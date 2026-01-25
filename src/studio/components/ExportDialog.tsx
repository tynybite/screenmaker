import React, { useState } from 'react';
import { X, Download, Loader2, Check, Eye, Smartphone, Monitor } from 'lucide-react';
import { useFramesStore } from '@/store/frames.store'; // Import store to get frames
import { FrameCard } from './FrameCard'; // Import FrameCard for preview

interface ExportSize {
  id: string;
  name: string;
  width: number;
  height: number;
  selected: boolean;
  category: 'ios' | 'android';
}

interface ExportDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onExport: (selectedSizes: ExportSize[]) => Promise<void>;
  isExporting: boolean;
}

const DEFAULT_IOS_SIZES: ExportSize[] = [
  { id: 'ios-6.9', name: '6.9" Display (iPhone 16 Pro Max)', width: 1320, height: 2868, selected: true, category: 'ios' },
  { id: 'ios-6.5', name: '6.5" Display (iPhone 11-15 Pro Max)', width: 1284, height: 2778, selected: true, category: 'ios' },
  { id: 'ios-5.5', name: '5.5" Display (iPhone 8 Plus)', width: 1242, height: 2208, selected: true, category: 'ios' },
];

const DEFAULT_ANDROID_SIZES: ExportSize[] = [
  { id: 'android-phone', name: 'Android Phone', width: 1080, height: 2400, selected: true, category: 'android' },
  { id: 'android-tablet-7', name: 'Android 7" Tablet', width: 1200, height: 1920, selected: true, category: 'android' },
  { id: 'android-tablet-10', name: 'Android 10" Tablet', width: 1800, height: 2560, selected: true, category: 'android' },
];

export const ExportDialog = ({ isOpen, onClose, onExport, isExporting }: ExportDialogProps) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'download'>('preview');
  const [previewDevice, setPreviewDevice] = useState<'ios' | 'android'>('android');
  const [iosSizes, setIosSizes] = useState<ExportSize[]>(DEFAULT_IOS_SIZES);
  const [androidSizes, setAndroidSizes] = useState<ExportSize[]>(DEFAULT_ANDROID_SIZES);

  // Get frames for preview
  const frames = useFramesStore((state) => state.frames);

  if (!isOpen) return null;

  const toggleSize = (id: string, category: 'ios' | 'android') => {
    if (category === 'ios') {
      setIosSizes(prev => prev.map(s => s.id === id ? { ...s, selected: !s.selected } : s));
    } else {
      setAndroidSizes(prev => prev.map(s => s.id === id ? { ...s, selected: !s.selected } : s));
    }
  };

  const handleExport = async () => {
    const selected = [
      ...iosSizes.filter(s => s.selected),
      ...androidSizes.filter(s => s.selected),
    ];
    await onExport(selected);
  };

  const totalSelected = iosSizes.filter(s => s.selected).length + androidSizes.filter(s => s.selected).length;

  // determine preview props based on selection
  // default to largest size for each category
  const previewSize = previewDevice === 'ios' 
    ? { width: 1320, height: 2868, deviceType: 'iphone-17-pro' } // iOS 6.9"
    : { width: 1080, height: 2400, deviceType: 'pixel-pro' };    // Android Phone generic

  // Preview scale to fit in modal
  const PREVIEW_SCALE = 0.2; 

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl flex h-[85vh] overflow-hidden">
        
        {/* Sidebar */}
        <div className="w-64 bg-gray-50 border-r border-gray-100 flex flex-col p-4">
          <h2 className="text-lg font-bold text-gray-900 px-4 mb-6">Export Studio</h2>
          
          <nav className="space-y-2 flex-1">
            <button
              onClick={() => setActiveTab('preview')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'preview' 
                  ? 'bg-white text-blue-600 shadow-sm ring-1 ring-gray-200' 
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <Eye className="w-5 h-5" />
              Preview & Check
            </button>
            <button
              onClick={() => setActiveTab('download')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'download' 
                  ? 'bg-white text-blue-600 shadow-sm ring-1 ring-gray-200' 
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <Download className="w-5 h-5" />
              Download Settings
            </button>
          </nav>

          <div className="pt-4 border-t border-gray-200">
             <button 
              onClick={onClose}
              className="w-full flex items-center justify-center gap-2 p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors text-sm"
            >
              Close
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#f8fafc]"> {/* darker bg for canvas feel */}
          
          {/* Header */}
          <div className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-8">
            <h3 className="text-lg font-semibold text-gray-900">
              {activeTab === 'preview' ? 'Visual Check' : 'Download Options'}
            </h3>
            
            {activeTab === 'preview' && (
              <div className="flex items-center bg-gray-100 p-1 rounded-lg">
                <button
                  onClick={() => setPreviewDevice('ios')}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
                    previewDevice === 'ios' ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Smartphone className="w-4 h-4" /> iOS View
                </button>
                <button
                  onClick={() => setPreviewDevice('android')}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
                    previewDevice === 'android' ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Smartphone className="w-4 h-4" /> Android View
                </button>
              </div>
            )}
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-8">
            
            {activeTab === 'preview' ? (
              <div className="flex flex-col items-center">
                <p className="text-gray-500 mb-8 text-center max-w-lg">
                  Preview how your screenshots will look on {previewDevice === 'ios' ? 'App Store' : 'Google Play'}. 
                  The background is resized to <b>{previewSize.width}x{previewSize.height}</b> while keeping your device frame intact.
                </p>

                {/* Horizontal Scroll for Frames */}
                <div className="flex gap-8 overflow-x-auto pb-8 w-full justify-center">
                  {frames.map((frame, index) => (
                    <div 
                      key={frame.id} 
                      className="origin-top flex-shrink-0 shadow-2xl rounded-2xl overflow-hidden ring-1 ring-black/5 bg-white"
                      style={{
                        width: previewSize.width * PREVIEW_SCALE,
                        height: previewSize.height * PREVIEW_SCALE,
                        // Fix scaling: FrameCard typically manages its own scale, 
                        // but here we are forcing dimensions. 
                        // We need to scale the CONTENT of the FrameCard to fit this box.
                        // Actually, FrameCard handles sizing via width/height props now!
                      }}
                    >
                      {/* We use a transform scale on a wrapper to scale the HUGE FrameCard down to preview size 
                          because FrameCard renders at 1:1 pixel size of target.
                      */}
                      <div style={{ transform: `scale(${PREVIEW_SCALE})`, transformOrigin: 'top left', width: previewSize.width, height: previewSize.height }}>
                        <FrameCard
                          index={index}
                          isSelected={false}
                          text={frame.text}
                          deviceType={frame.deviceType} // Keep original device!
                          screenshot={frame.screenshot}
                          scale={1}
                          rotation={0}
                          x={0}
                          y={0}
                          frameColor={frame.frameColor}
                          backgroundColor={frame.backgroundColor}
                          textStyle={frame.textStyle}
                          textTransform={{ 
                            rotation: frame.textRotation || 0, 
                            scale: frame.textScale || 1 
                          }}
                          textPosition={frame.textPosition}
                          devicePosition={frame.devicePosition}
                          subtitle={frame.subtitle}
                          subtitleStyle={frame.subtitleStyle}
                          badge={frame.badge}
                          onSelect={() => {}}
                          activeContext=""
                          // Force Preview Dimensions
                          width={previewSize.width}
                          height={previewSize.height}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="max-w-2xl mx-auto space-y-8">
                {/* iOS Section */}
                <div>
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">iOS (App Store)</h3>
                  <div className="space-y-2">
                    {iosSizes.map(size => (
                      <label key={size.id} className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-xl hover:border-blue-400 hover:bg-blue-50/30 cursor-pointer transition-all shadow-sm group">
                        <div className={`
                          w-5 h-5 rounded border flex items-center justify-center transition-colors
                          ${size.selected 
                            ? 'bg-blue-500 border-blue-500 text-white' 
                            : 'border-gray-300 bg-white group-hover:border-blue-400'
                          }
                        `}>
                          {size.selected && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <input 
                          type="checkbox" 
                          className="hidden"
                          checked={size.selected}
                          onChange={() => toggleSize(size.id, 'ios')}
                        />
                        <div>
                          <div className="text-sm font-medium text-gray-900">{size.name}</div>
                          <div className="text-xs text-gray-400">{size.width} x {size.height} px</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Android Section */}
                <div>
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Android (Google Play)</h3>
                  <div className="space-y-2">
                    {androidSizes.map(size => (
                      <label key={size.id} className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-xl hover:border-green-400 hover:bg-green-50/30 cursor-pointer transition-all shadow-sm group">
                        <div className={`
                          w-5 h-5 rounded border flex items-center justify-center transition-colors
                          ${size.selected 
                            ? 'bg-green-500 border-green-500 text-white' 
                            : 'border-gray-300 bg-white group-hover:border-green-400'
                          }
                        `}>
                          {size.selected && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <input 
                          type="checkbox" 
                          className="hidden"
                          checked={size.selected}
                          onChange={() => toggleSize(size.id, 'android')}
                        />
                        <div>
                          <div className="text-sm font-medium text-gray-900">{size.name}</div>
                          <div className="text-xs text-gray-400">{size.width} x {size.height} px</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer (Actions) */}
          <div className="p-6 bg-white border-t border-gray-100 flex items-center justify-between">
            <div className="text-sm text-gray-500">
               {activeTab === 'download' && (
                 <>Exporting <span className="font-semibold text-gray-900">{totalSelected}</span> sizes</>
               )}
            </div>
            
            <button
              onClick={handleExport}
              disabled={isExporting || totalSelected === 0}
              className={`
                px-8 py-3 text-sm font-bold text-white rounded-xl flex items-center gap-2
                ${isExporting || totalSelected === 0
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-600/20 transform hover:-translate-y-0.5'
                }
                transition-all
              `}
            >
              {isExporting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Generating Zip...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  Download ZIP
                </>
              )}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
