import React, { useState, useEffect } from 'react';
import { ActiveSection, SECTIONS_CONFIG, SECTIONS_LIST } from '../data/sectionsData';
import { Wifi, Volume2, Battery, Search, Sparkles } from 'lucide-react';

interface MacMenuBarProps {
  activeSection: ActiveSection;
  onSelectSection: (section: ActiveSection) => void;
  onOpenResume: () => void;
}

export const MacMenuBar: React.FC<MacMenuBarProps> = ({
  activeSection,
  onSelectSection,
  onOpenResume,
}) => {
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      };
      setCurrentTime(now.toLocaleDateString('es-ES', options).replace('.', ''));
    };

    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      role="banner" 
      aria-label="Barra de menú del sistema Mac OS X"
      className="fixed top-0 left-0 right-0 z-50 h-7 bg-white/85 backdrop-blur-md border-b border-black/15 shadow-2xs flex items-center justify-between px-3 text-[12px] font-sans select-none text-zinc-900"
    >
      {/* Left Menu Items */}
      <div className="flex items-center gap-4">
        {/* Vintage Apple Logo */}
        <button
          onClick={() => onSelectSection('inicio')}
          aria-label="Menú Apple - Ir al inicio"
          className="text-zinc-900 hover:text-black font-bold text-sm leading-none cursor-pointer focus-visible:outline-none"
        >
          
        </button>

        {/* Application Name in Bold */}
        <div className="font-bold tracking-tight text-zinc-900 flex items-center gap-1.5">
          <span>Mitsoto Arellano</span>
          <span className="text-[10px] font-mono text-[#0f6fe4] font-medium hidden sm:inline">10.4 Tiger</span>
        </div>

        {/* Navigation Dropdown-style menus */}
        <nav className="hidden md:flex items-center gap-3 text-zinc-700 text-[12px]" aria-label="Menús de navegación">
          {SECTIONS_LIST.map((secId) => {
            const sec = SECTIONS_CONFIG[secId];
            const isActive = activeSection === secId;
            return (
              <button
                key={secId}
                onClick={() => onSelectSection(secId)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-1.5 py-0.5 rounded-xs transition-colors cursor-pointer focus-visible:outline-none ${
                  isActive ? 'bg-[#2884f0] text-white font-medium' : 'hover:bg-black/5 text-zinc-800'
                }`}
              >
                {sec.navLabel}
              </button>
            );
          })}

          <button
            onClick={onOpenResume}
            className="px-1.5 py-0.5 rounded-xs transition-colors cursor-pointer hover:bg-black/5 text-zinc-800 font-medium"
          >
            Curriculum
          </button>
        </nav>
      </div>

      {/* Right System Tray: Status, Date, Time, Spotlight */}
      <div className="flex items-center gap-3 text-[11px] text-zinc-700 font-medium">
        <div className="hidden sm:flex items-center gap-2 text-zinc-600">
          <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
          <Wifi className="w-3.5 h-3.5" aria-hidden="true" />
          <Battery className="w-3.5 h-3.5" aria-hidden="true" />
        </div>

        {/* Clock */}
        <div className="font-mono text-zinc-800 text-[11px]">
          {currentTime || 'Sáb 26 Sep 13:48'}
        </div>

        {/* Vintage Spotlight Icon (Blue circle with magnifying glass) */}
        <button
          onClick={() => onSelectSection('casos')}
          title="Buscar proyectos en Spotlight"
          aria-label="Buscar proyectos"
          className="w-4.5 h-4.5 rounded-full bg-gradient-to-b from-[#4fa5f8] to-[#126fda] border border-[#0d59b8] flex items-center justify-center text-white shadow-2xs hover:brightness-110 cursor-pointer focus-visible:outline-none"
        >
          <Search className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
