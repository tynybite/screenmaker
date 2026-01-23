import { useFramesStore, TextStyle } from '@/store/frames.store';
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
  frameColor?: string;
  backgroundColor?: string;
  textStyle?: TextStyle;
  textTransform?: { rotation: number; scale: number };
  onSelect: (context: 'text' | 'device' | 'background' | 'uploads') => void;
  activeContext?: string;
}

export const FrameCard = ({
  index,
  isSelected,
  text,
  deviceType,
  screenshot,
  scale = 1,
  rotation = 0,
  frameColor,
  backgroundColor = '#d4f5f5',
  textStyle,
  textTransform = { rotation: 0, scale: 1 },
  onSelect,
  activeContext,
}: FrameCardProps) => {
  const updateFrameTransform = useFramesStore((s) => s.updateFrameTransform);
  const updateFrameTextTransform = useFramesStore((s) => s.updateFrameTextTransform);
  const updateFrameText = useFramesStore((s) => s.updateFrameText);

  // Get Device Definition
  const deviceDef = DEVICES[deviceType] || DEVICES['iphone-17-pro'];
  const DeviceComponent = deviceDef.component;

  // Constants
  const cardWidth = 250;
  const cardHeight = 500;
  const deviceBaseWidth = 250 * 0.65; // ~162px base width

  return (
    <div
      onClick={(e) => { e.stopPropagation(); onSelect('background'); }}
      className={`
        relative flex-shrink-0 flex flex-col items-center
        rounded-2xl cursor-pointer transition-all duration-200
        overflow-hidden
        ${isSelected 
          ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-[#e5e5e5]' 
          : 'hover:ring-2 hover:ring-blue-300 hover:ring-offset-2 hover:ring-offset-[#e5e5e5]'
        }
      `}
      style={{
        width: `${cardWidth}px`,
        height: `${cardHeight}px`,
        backgroundColor: backgroundColor, // Use dynamic color
        padding: '24px 16px',
      }}
    >
      {/* 1. Text Area (Fixed at top) */}
      <div 
        className="w-full z-20 mb-8 cursor-text relative flex justify-center" // added flex justify-center to help centering
        onClick={(e) => { e.stopPropagation(); onSelect('text'); }}
      >
        {isSelected && activeContext === 'text' ? (
           <TransformControls
             scale={textTransform.scale}
             rotation={textTransform.rotation}
             canvasScale={1}
             onTransformChange={(t) => updateFrameTextTransform(index, t)}
             onDelete={() => updateFrameText(index, '')}
           >
             <div className="p-4 border border-transparent hover:border-blue-200/50 transition-colors rounded-lg"> {/* Added padding wrapper */}
               <span 
                className="block hover:opacity-80 transition-opacity"
                style={{ 
                  fontFamily: textStyle?.fontFamily || 'system-ui, -apple-system, sans-serif',
                  fontSize: `${textStyle?.fontSize || 20}px`,
                  fontWeight: textStyle?.fontWeight || 'bold',
                  fontStyle: textStyle?.fontStyle || 'normal',
                  textDecoration: textStyle?.textDecoration || 'none',
                  lineHeight: textStyle?.lineHeight || 1.2,
                  color: textStyle?.color || '#000000',
                  textAlign: textStyle?.textAlign || 'center',
                  whiteSpace: 'pre-wrap', // Multi-line support
                  wordBreak: 'break-word',
                  minWidth: '20px', // Hit area for empty text
                }}
              >
                {text || 'Add text here'}
              </span>
            </div>
           </TransformControls>
        ) : (
          /* Static Text */
           <span 
            className="block hover:opacity-80 transition-opacity"
            style={{ 
              fontFamily: textStyle?.fontFamily || 'system-ui, -apple-system, sans-serif',
              fontSize: `${textStyle?.fontSize || 20}px`,
              fontWeight: textStyle?.fontWeight || 'bold',
              fontStyle: textStyle?.fontStyle || 'normal',
              textDecoration: textStyle?.textDecoration || 'none',
              lineHeight: textStyle?.lineHeight || 1.2,
              color: textStyle?.color || '#000000',
              textAlign: textStyle?.textAlign || 'center',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              // Apply static transform
              transform: `scale(${textTransform.scale}) rotate(${textTransform.rotation}deg)`,
              transformOrigin: 'center center',
            }}
          >
            {text || 'Add text here'}
          </span>
        )}
      </div>

      {/* 2. Device Container (Centered, Scalable) */}
      <div className="flex-1 w-full flex items-center justify-center relative">
        {isSelected && (activeContext === 'device' || activeContext === 'elements') ? ( // Explicit check for device/elements context
          /* Interactive Mode (Selected) */
          <div onClick={(e) => e.stopPropagation()}>
            <TransformControls
              scale={scale}
              rotation={rotation}
              canvasScale={1}
              onTransformChange={(t) => updateFrameTransform(index, t)}
            >
              <div onClick={(e) => { 
                e.stopPropagation(); 
                onSelect('device'); 
              }}>
                <DeviceComponent 
                  width={deviceBaseWidth} 
                  height={deviceBaseWidth / deviceDef.aspectRatio} // Maintain aspect ratio
                  screenshot={screenshot}
                  frameColor={frameColor} // Pass color
                />
              </div>
            </TransformControls>
          </div>
        ) : (
          /* Static Mode (Not Selected) - Just applying styles */
          <div
            onClick={(e) => {
              e.stopPropagation();
              onSelect('device');
            }}
            style={{
              transform: `scale(${scale}) rotate(${rotation}deg)`,
              transformOrigin: 'center center',
              transition: 'transform 0.2s ease-out'
            }}
          >
            <DeviceComponent 
              width={deviceBaseWidth} 
              height={deviceBaseWidth / deviceDef.aspectRatio}
              screenshot={screenshot}
              frameColor={frameColor} // Pass color
            />
          </div>
        )}
      </div>
    </div>
  );
};
