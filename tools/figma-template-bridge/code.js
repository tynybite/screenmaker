// Utility: RGB to Hex
function rgbToHex(r, g, b) {
  const toHex = (value) => {
    const hex = Math.round(value * 255).toString(16);
    return hex.length === 1 ? "0" + hex : hex;
  };
  return "#" + toHex(r) + toHex(g) + toHex(b);
}

// Utility: Find all text nodes sorted by font size (largest first)
function findTextNodes(node) {
  const textNodes = [];

  function traverse(n) {
    if (n.type === 'TEXT') {
      const fontSize = typeof n.fontSize === 'symbol' ? 12 : n.fontSize;
      textNodes.push({ node: n, fontSize: fontSize });
    }
    if ('children' in n) {
      for (const child of n.children) {
        traverse(child);
      }
    }
  }
  traverse(node);
  
  // Sort by font size descending
  textNodes.sort((a, b) => b.fontSize - a.fontSize);
  return textNodes;
}

// Utility: Get background color
function getBackgroundColor(node) {
  if (node.fills && node.fills.length > 0) {
    const fill = node.fills[0];
    if (fill.type === 'SOLID') {
      return rgbToHex(fill.color.r, fill.color.g, fill.color.b);
    }
  }
  return '#FFFFFF';
}

// Utility: Detect text position relative to frame
function detectTextPosition(textNode, frameNode) {
  if (!textNode || !frameNode) return 'top';
  
  const textBounds = textNode.absoluteBoundingBox;
  const frameBounds = frameNode.absoluteBoundingBox;
  
  if (!textBounds || !frameBounds) return 'top';
  
  const frameCenter = frameBounds.y + (frameBounds.height / 2);
  const textCenter = textBounds.y + (textBounds.height / 2);
  
  // If text is in lower half of frame
  if (textCenter > frameCenter) {
    return 'bottom';
  }
  return 'top';
}

// Utility: Find badge-like text (short, uppercase, positioned at edges)
function findBadge(node) {
  const textNodes = findTextNodes(node);
  
  for (const item of textNodes) {
    const text = item.node.characters;
    // Badge heuristic: short text (< 20 chars), uppercase
    if (text.length < 20 && text === text.toUpperCase() && text.length > 2) {
      const bounds = item.node.absoluteBoundingBox;
      const parentBounds = node.absoluteBoundingBox;
      
      if (bounds && parentBounds) {
        // Determine position
        const isTop = bounds.y < parentBounds.y + (parentBounds.height * 0.3);
        const isBottom = bounds.y > parentBounds.y + (parentBounds.height * 0.7);
        const isLeft = bounds.x < parentBounds.x + (parentBounds.width * 0.3);
        
        let position = 'bottom-center';
        if (isTop && isLeft) position = 'top-left';
        else if (isTop) position = 'top-right';
        
        // Get badge background color (look at parent rectangle if available)
        let bgColor = '#047857';
        const parent = item.node.parent;
        if (parent && parent.fills && parent.fills.length > 0 && parent.fills[0].type === 'SOLID') {
          bgColor = rgbToHex(parent.fills[0].color.r, parent.fills[0].color.g, parent.fills[0].color.b);
        }
        
        return {
          text: text,
          position: position,
          backgroundColor: bgColor,
          textColor: '#ffffff'
        };
      }
    }
  }
  return null;
}

// Main Extraction Logic
function processSelection() {
  let nodesToProcess = figma.currentPage.selection;
  
  if (nodesToProcess.length === 0) {
    figma.ui.postMessage({ type: 'error', text: 'Please select at least one Frame.' });
    return;
  }

  // Smart Traversal
  // 1. If User carefully selected multiple Frames (e.g. 5 columns), use them exactly as is.
  // 2. If User selected just ONE Container, check if it has children and use them.
  
  if (nodesToProcess.length === 1) {
    const container = nodesToProcess[0];
    if ('children' in container) {
      const childFrames = container.children.filter(child => 
        child.type === 'FRAME' || child.type === 'INSTANCE' || child.type === 'GROUP'
      );
      // Only auto-dive if there are sufficient children to constitute a set
      if (childFrames.length >= 2) {
        nodesToProcess = childFrames;
      }
    }
  }
  
  // Sort by X position (Left to Right)
  // This ensures that if you select 5 columns, they appear in order 1-2-3-4-5
  const sortedNodes = [...nodesToProcess].sort((a, b) => {
    const ax = (a.absoluteBoundingBox && a.absoluteBoundingBox.x) ? a.absoluteBoundingBox.x : 0;
    const bx = (b.absoluteBoundingBox && b.absoluteBoundingBox.x) ? b.absoluteBoundingBox.x : 0;
    return ax - bx;
  });

  const frames = [];

  for (const node of sortedNodes) {
    if (node.type !== 'FRAME' && node.type !== 'COMPONENT' && node.type !== 'INSTANCE' && node.type !== 'GROUP') {
      continue;
    }

    // Find text nodes
    const textNodes = findTextNodes(node);
    const titleNode = textNodes.length > 0 ? textNodes[0].node : null;
    const subtitleNode = textNodes.length > 1 ? textNodes[1].node : null;
    
    const titleText = titleNode ? titleNode.characters : 'New Feature';
    const subtitleText = subtitleNode ? subtitleNode.characters : undefined;
    
    const textColor = titleNode && titleNode.fills && titleNode.fills[0] && titleNode.fills[0].type === 'SOLID' 
        ? rgbToHex(titleNode.fills[0].color.r, titleNode.fills[0].color.g, titleNode.fills[0].color.b)
        : '#000000';
    
    const fontWeight = titleNode && titleNode.fontName && titleNode.fontName.style && titleNode.fontName.style.includes('Bold') ? '700' : '400';
    const bgColor = getBackgroundColor(node);
    const textPosition = detectTextPosition(titleNode, node);
    const badge = findBadge(node);

    // Build Frame Object with new schema fields
    frames.push({
      text: titleText,
      deviceType: 'iphone-17-pro',
      backgroundColor: bgColor,
      frameColor: '#32394F',
      textStyle: {
        fontFamily: 'Inter',
        fontSize: 42,
        fontWeight: fontWeight,
        fontStyle: 'normal',
        textDecoration: 'none',
        textAlign: 'center',
        lineHeight: 1.2,
        color: textColor,
      },
      scale: 1,
      rotation: 0,
      // New fields
      textPosition: textPosition,
      devicePosition: { x: 0.5, y: 0.5 },
      subtitle: subtitleText,
      badge: badge
    });
  }

  if (frames.length === 0) {
    figma.ui.postMessage({ type: 'error', text: 'No valid top-level Frames found in selection.' });
    return;
  }

  // Construct final Template JSON
  const template = {
    id: 'tpl_' + Math.random().toString(36).substr(2, 9),
    name: "Exported Template",
    description: "Imported from Figma",
    thumbnail: frames[0].backgroundColor,
    frames: frames
  };

  const jsonOutput = JSON.stringify(template, null, 2);
  
  figma.ui.postMessage({ 
    type: 'export', 
    json: jsonOutput,
    count: frames.length
  });
}

// UI Setup
figma.showUI(__html__, { width: 400, height: 450 });

// Run
processSelection();
