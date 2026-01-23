import React, { useState, useEffect, useRef } from 'react';
import { Search, ChevronDown, Check } from 'lucide-react';
import { GOOGLE_FONTS } from '@/studio/config/fonts';

interface FontPickerProps {
  currentFont: string;
  onFontChange: (font: string) => void;
}

export const FontPicker = ({ currentFont, onFontChange }: FontPickerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter fonts based on search
  const filteredFonts = GOOGLE_FONTS.filter(font => 
    font.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Load fonts for the list display
  useEffect(() => {
    if (isOpen) {
      // Create a single link tag for all filtered fonts to minimize requests
      // Limit to top 20 visible to avoid huge request URLs if list is long
      const visibleFonts = filteredFonts.slice(0, 20);
      if (visibleFonts.length === 0) return;

      const link = document.createElement('link');
      const fontQuery = visibleFonts.map(f => f.replace(/ /g, '+')).join('&family=');
      link.href = `https://fonts.googleapis.com/css2?family=${fontQuery}&display=swap&text=${visibleFonts.map(f => encodeURIComponent(f)).join('')}`; 
      // Optimization: text= parameter is too complex with multiple families, standard load is safer
      link.href = `https://fonts.googleapis.com/css2?family=${fontQuery}:wght@400&display=swap`;
      link.rel = 'stylesheet';
      link.className = 'font-picker-preview-styles';
      
      // Cleanup previous standard previews
      const oldLinks = document.querySelectorAll('.font-picker-preview-styles');
      oldLinks.forEach(el => el.remove());

      document.head.appendChild(link);
    }
  }, [isOpen, searchQuery]); // Re-run when list changes or opens

  return (
    <div className="relative space-y-2" ref={dropdownRef}>
      <p className="text-xs text-[#737373] uppercase font-bold tracking-wider">Font Family</p>
      
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-3 bg-[#262626] border border-[#333] rounded-lg text-white text-sm flex items-center justify-between hover:border-blue-500 transition-colors"
      >
        <span style={{ fontFamily: currentFont }}>{currentFont}</span>
        <ChevronDown className="w-4 h-4 text-[#737373]" />
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-[#202020] border border-[#333] rounded-xl shadow-2xl z-50 overflow-hidden flex flex-col max-h-[400px]">
          
          {/* Search Bar */}
          <div className="p-3 border-b border-[#333] bg-[#202020] z-10">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#737373]" />
              <input
                type="text"
                placeholder="Search fonts..."
                className="w-full bg-[#141414] border border-[#333] rounded-lg py-2 pl-9 pr-3 text-sm text-white placeholder-[#525252] focus:outline-none focus:border-blue-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
            </div>
          </div>

          {/* Font List */}
          <div className="overflow-y-auto flex-1 p-2 scrollbar-thin scrollbar-thumb-[#404040]">
            <button
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-[#262626] transition-colors mb-2 text-left group"
              onClick={() => {
                onFontChange('system-ui, -apple-system, sans-serif');
                setIsOpen(false);
              }}
            >
              <span className="text-sm text-white font-medium">System UI</span>
              {currentFont.includes('system-ui') && <Check className="w-4 h-4 text-blue-500" />}
            </button>
            <div className="h-px bg-[#333] mx-2 mb-2" />

            {filteredFonts.map((font) => (
              <button
                key={font}
                className="w-full flex items-center justify-between px-3 py-3 rounded-lg hover:bg-[#262626] transition-colors text-left group"
                onClick={() => {
                  onFontChange(font);
                  setIsOpen(false);
                }}
                onMouseEnter={() => {
                    // Pre-load on hover for instant application on click (user request)
                    // We can also trigger a temporary preview on the canvas here if we pass a callback
                    const link = document.createElement('link');
                    link.href = `https://fonts.googleapis.com/css2?family=${font.replace(/ /g, '+')}:wght@400;700&display=swap`;
                    link.rel = 'stylesheet';
                    document.head.appendChild(link);
                }}
              >
                <span 
                  className="text-lg text-white"
                  style={{ fontFamily: font }}
                >
                  {font}
                </span>
                {currentFont === font && <Check className="w-4 h-4 text-blue-500" />}
              </button>
            ))}
            
            {filteredFonts.length === 0 && (
              <p className="text-center text-[#737373] text-sm py-8">No fonts found</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
