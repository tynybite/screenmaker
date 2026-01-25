import { useFramesStore, TextStyle, TextPosition, DevicePosition, Badge } from '@/store/frames.store';
import { DEVICES } from '../config/devices';
import { TransformControls } from './TransformControls';

interface FrameCardProps {
  index: number;
  isSelected: boolean;
  text: string;
  deviceType: string;
  screenshot?: string;
  scale?: number;
  rotation?: number;
  x?: number;
  y?: number;
  frameColor?: string;
  backgroundColor?: string;
  textStyle?: TextStyle;
  textTransform?: { rotation: number; scale: number };
  // New props
  textPosition?: TextPosition;
  devicePosition?: DevicePosition;
  subtitle?: string;
  subtitleStyle?: TextStyle;
  badge?: Badge;
  onSelect: (context: 'text' | 'device' | 'background' | 'uploads') => void;
  activeContext?: string;
  // Dimensions for export
  width?: number;
  height?: number;
}

// Sub-component for text block
const TextBlock = ({ 
  text, 
  textStyle, 
  textTransform = { rotation: 0, scale: 1 },
  isEditing,
  onTransformChange,
  onDelete,
  width,
}: {
  text: string;
  textStyle?: TextStyle;
  textTransform?: { rotation: number; scale: number };
  isEditing: boolean;
  onTransformChange?: (t: { rotation?: number; scale?: number }) => void;
  onDelete?: () => void;
  width?: number;
}) => {
  // Calculate scale factor if this is an export frame (width prop passed)
  // Base width is 250px. If width is 1080px, scale is ~4.32
  const contextScale = width ? width / 250 : 1;

  const baseStyle = {
    fontFamily: textStyle?.fontFamily || 'system-ui, -apple-system, sans-serif',
    fontSize: `${(textStyle?.fontSize || 20) * contextScale}px`,
    fontWeight: textStyle?.fontWeight || 'bold',
    fontStyle: textStyle?.fontStyle || 'normal',
    textDecoration: textStyle?.textDecoration || 'none',
    lineHeight: textStyle?.lineHeight || 1.2,
    color: textStyle?.color || '#000000',
    textAlign: textStyle?.textAlign || 'center' as const,
    whiteSpace: 'pre-wrap' as const,
    wordBreak: 'break-word' as const,
  };

  if (isEditing && onTransformChange) {
    return (
      <TransformControls
        scale={textTransform.scale}
        rotation={textTransform.rotation}
        canvasScale={1}
        onTransformChange={onTransformChange}
        onDelete={onDelete}
      >
        <div className="p-4 border border-transparent hover:border-blue-200/50 transition-colors rounded-lg">
          <span className="block" style={baseStyle}>
            {text || 'Add text here'}
          </span>
        </div>
      </TransformControls>
    );
  }

  return (
    <span 
      className="block hover:opacity-80 transition-opacity"
      style={{ 
        ...baseStyle,
        transform: `scale(${textTransform.scale}) rotate(${textTransform.rotation}deg)`,
        transformOrigin: 'center center',
      }}
    >
      {text || 'Add text here'}
    </span>
  );
};

export const FrameCard = ({
  index,
  isSelected,
  text,
  deviceType,
  screenshot,
  scale = 1,
  rotation = 0,
  x = 0,
  y = 0,
  frameColor,
  backgroundColor = '#d4f5f5',
  textStyle,
  textTransform = { rotation: 0, scale: 1 },
  textPosition = 'top',
  devicePosition = { x: 0.5, y: 0.5 },
  subtitle,
  subtitleStyle,
  badge,
  onSelect,
  activeContext,
  width,
  height,
}: FrameCardProps) => {
  const updateFrameTransform = useFramesStore((s) => s.updateFrameTransform);
  const updateFrameTextTransform = useFramesStore((s) => s.updateFrameTextTransform);
  const updateFrameText = useFramesStore((s) => s.updateFrameText);

  // Get Device Definition
  const deviceDef = DEVICES[deviceType] || DEVICES['iphone-17-pro'];
  const DeviceComponent = deviceDef.component;

  // Constants - Use provided dimensions or defaults
  const cardWidth = width || 250;
  // Calculate scale factor for subtitle/other elements if this is an export frame
  const contextScale = width ? width / 250 : 1;


  const cardHeight = height || 500;
  // Scale device relative to the card size. 
  // Base scaling: 250px -> 65% width. larger cards should scale proportionally?
  // Let's keep the relative ratio: 0.65 of width
  const deviceBaseWidth = cardWidth * 0.65;
  
  // For export (large sizes), we might want to cap the device size or adjust scaling?
  // Actually, if cardWidth is 1080 (Export), deviceBaseWidth will be ~700. This is correct.

  // Determine layout direction based on textPosition
  const isOverlay = textPosition.startsWith('overlay');
  const isTextBottom = textPosition === 'bottom' || textPosition === 'overlay-bottom';

  // Calculate device offset from center (for devicePosition)
  const deviceOffsetX = (devicePosition.x - 0.5) * cardWidth * 0.5;
  // Adjust Y range slightly
  const deviceOffsetY = (devicePosition.y - 0.5) * cardHeight * 0.5;

  // Text area component
  const TextArea = (
    <div 
      className={`w-full z-20 cursor-text relative flex flex-col items-center ${isOverlay ? 'absolute' : ''} ${isTextBottom && isOverlay ? 'bottom-6' : isOverlay ? 'top-6' : ''}`}
      onClick={(e) => { e.stopPropagation(); onSelect('text'); }}
      style={{ padding: isOverlay ? '0 16px' : undefined }}
    >
      <TextBlock
        text={text}
        textStyle={textStyle}
        textTransform={textTransform}
        isEditing={isSelected && activeContext === 'text'}
        onTransformChange={(t) => updateFrameTextTransform(index, t)}
        onDelete={() => updateFrameText(index, '')}
        width={cardWidth} // Pass current width (250 or export width)
      />
      {subtitle && (
        <span 
          className="block mt-2 opacity-80"
          style={{
            fontFamily: subtitleStyle?.fontFamily || textStyle?.fontFamily || 'system-ui',
            fontSize: `${(subtitleStyle?.fontSize || 14) * contextScale}px`,
            color: subtitleStyle?.color || textStyle?.color || '#666666',
            textAlign: 'center',
          }}
        >
          {subtitle}
        </span>
      )}
    </div>
  );

  // Device area component
  const DeviceArea = (
    <div 
      className="flex-1 w-full flex items-center justify-center relative"
      style={{ transform: `translate(${deviceOffsetX}px, ${deviceOffsetY}px)` }}
    >
      {isSelected && (activeContext === 'device' || activeContext === 'elements') ? (
        <div onClick={(e) => e.stopPropagation()}>
          <TransformControls
            scale={scale}
            rotation={rotation}
            x={x}
            y={y}
            canvasScale={1}
            onTransformChange={(t) => updateFrameTransform(index, t)}
          >
            <div onClick={(e) => { e.stopPropagation(); onSelect('device'); }}>
              <DeviceComponent 
                width={deviceBaseWidth} 
                height={deviceBaseWidth / deviceDef.aspectRatio}
                screenshot={screenshot}
                frameColor={frameColor}
              />
            </div>
          </TransformControls>
        </div>
      ) : (
        <div
          onClick={(e) => { e.stopPropagation(); onSelect('device'); }}
          style={{
            transform: `translate(${x}px, ${y}px) scale(${scale}) rotate(${rotation}deg)`,
            transformOrigin: 'center center',
            transition: 'transform 0.2s ease-out'
          }}
        >
          <DeviceComponent 
            width={deviceBaseWidth} 
            height={deviceBaseWidth / deviceDef.aspectRatio}
            screenshot={screenshot}
            frameColor={frameColor}
          />
        </div>
      )}
    </div>
  );

  // Badge component (Enhanced)
  const isBottomFooterBadge = badge && badge.position === 'bottom-center';
  
  const BadgeElement = badge && (
    <div 
      className={`absolute z-30 font-bold uppercase tracking-wider ${
        isBottomFooterBadge 
          ? 'bottom-0 left-0 right-0 py-4 flex justify-center items-center' // Full width footer
          : badge.position === 'top-left' ? 'top-3 left-3 px-3 py-1.5 text-xs rounded'
          : 'top-3 right-3 px-3 py-1.5 text-xs rounded'
      }`}
      style={{
        backgroundColor: badge.backgroundColor || '#047857',
        color: badge.textColor || '#ffffff',
        height: isBottomFooterBadge ? '60px' : 'auto',
      }}
    >
      {badge.text}
    </div>
  );

  return (
    <div
      onClick={(e) => { e.stopPropagation(); onSelect('background'); }}
      className={`
        relative flex-shrink-0 flex items-center
        rounded-2xl cursor-pointer transition-all duration-200
        /* overflow-hidden removed to allow free-floating devices */
        ${isOverlay ? '' : 'flex-col'}
        ${isSelected 
          ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-[#e5e5e5] z-50' /* High Z-index when selected */
          : 'hover:ring-2 hover:ring-blue-300 hover:ring-offset-2 hover:ring-offset-[#e5e5e5] z-0'
        }
      `}
      style={{
        width: `${cardWidth}px`,
        height: `${cardHeight}px`,
        backgroundColor: backgroundColor,
        padding: isBottomFooterBadge ? '24px 16px 84px 16px' : '24px 16px', // Extra padding bottom for footer
        flexDirection: isTextBottom && !isOverlay ? 'column-reverse' : 'column',
      }}
    >
      {BadgeElement}
      
      {/* Render in correct order based on position */}
      {isOverlay ? (
        <>
          {DeviceArea}
          {TextArea}
        </>
      ) : (
        <>
          {!isTextBottom && <div className="mb-4">{TextArea}</div>}
          
          <div className="flex-1 w-full relative flex justify-center">
             {DeviceArea}
          </div>

          {isTextBottom && <div className="mt-4">{TextArea}</div>}
        </>
      )}
    </div>
  );
};
