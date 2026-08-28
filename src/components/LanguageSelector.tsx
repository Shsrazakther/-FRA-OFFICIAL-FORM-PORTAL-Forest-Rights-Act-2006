import React, { useState, useRef, useEffect } from 'react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { useTranslation, LanguageOption } from '../context/LanguageContext';
import { Language } from '../types';

interface LanguageSelectorProps {
  variant?: 'header' | 'modal' | 'compact';
  className?: string;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ 
  variant = 'header',
  className = '' 
}) => {
  const { language, setLanguage, supportedLanguages, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const currentOption = supportedLanguages.find(l => l.code === language) || supportedLanguages[0];

  const handleSelectLanguage = (code: Language) => {
    setLanguage(code);
    setIsOpen(false);
  };

  return (
    <div 
      id="fra-language-selector-root" 
      ref={dropdownRef} 
      className={`relative inline-block text-left ${className}`}
    >
      {/* Trigger Button */}
      <button
        id="fra-language-selector-button"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Select language"
        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-200 bg-slate-800/90 hover:bg-slate-700 hover:text-white border border-slate-700 rounded-xl transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
      >
        <Globe className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
        
        {/* Desktop display */}
        <span className="hidden sm:inline-block font-medium">
          {currentOption.nativeName}
        </span>
        
        {/* Mobile compact display */}
        <span className="sm:hidden font-bold text-[11px]">
          {currentOption.shortLabel}
        </span>

        <ChevronDown 
          className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180 text-emerald-400' : ''}`} 
          aria-hidden="true" 
        />
      </button>

      {/* Clean Dropdown Menu */}
      {isOpen && (
        <div
          id="fra-language-dropdown-menu"
          role="listbox"
          aria-label="Available languages"
          className="absolute right-0 mt-2 w-48 sm:w-52 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        >
          {/* Header Title */}
          <div className="px-3.5 py-2.5 bg-slate-950/60 border-b border-slate-800 flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
            <span className="text-[11px] font-bold text-slate-400 tracking-wider uppercase">
              {t('language')}
            </span>
          </div>

          {/* Language Options List */}
          <div className="p-1.5 space-y-0.5">
            {supportedLanguages.map((opt: LanguageOption) => {
              const isSelected = opt.code === language;
              return (
                <button
                  key={opt.code}
                  id={`fra-lang-option-${opt.code}`}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelectLanguage(opt.code)}
                  className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-xl transition-colors text-left cursor-pointer group ${
                    isSelected 
                      ? 'bg-emerald-600/20 text-emerald-300 font-bold' 
                      : 'text-slate-200 hover:bg-slate-800 hover:text-white font-medium'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {/* Checkmark Indicator */}
                    <div className="w-4 h-4 flex items-center justify-center">
                      {isSelected ? (
                        <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                      ) : (
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-slate-400 transition-colors" />
                      )}
                    </div>
                    
                    {/* Native Name */}
                    <span className={`text-sm ${opt.code === 'ur' ? 'font-urdu' : opt.code === 'hi' ? 'font-hindi' : ''}`}>
                      {opt.nativeName}
                    </span>
                  </div>

                  {/* Code Badge */}
                  <span className="text-[10px] text-slate-400 px-1.5 py-0.5 rounded bg-slate-800/60 border border-slate-700/50">
                    {opt.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
