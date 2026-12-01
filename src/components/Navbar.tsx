import React, { useState } from 'react';
import { ArrowUpRight, FileText, ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';
import { ActiveSection, SECTIONS_CONFIG, SECTIONS_LIST } from '../data/sectionsData';

interface NavbarProps {
  activeSection: ActiveSection;
  onSelectSection: (section: ActiveSection) => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onSelectSection,
  onOpenResume,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'inicio' as ActiveSection, number: '00', label: 'Inicio' },
    { id: 'enfoque' as ActiveSection, number: '01', label: 'Enfoque' },
    { id: 'casos' as ActiveSection, number: '02', label: 'Casos' },
    { id: 'perfil' as ActiveSection, number: '03', label: 'Perfil' },
    { id: 'contacto' as ActiveSection, number: '04', label: 'Contacto' },
  ];

  const current = SECTIONS_CONFIG[activeSection];

  const handlePrev = () => {
    onSelectSection(current.prevId);
  };

  const handleNext = () => {
    onSelectSection(current.nextId);
  };

  return (
    <div className="border-b border-[#b6b6b6] select-none">
      
      {/* 1. Authentic Mac OS X Window Titlebar (Brushed Metal / Aqua Platinum) */}
      <div className="h-9 px-3.5 bg-gradient-to-b from-[#ececec] via-[#e2e2e2] to-[#d4d4d4] flex items-center justify-between border-b border-[#bebebe] mac-pinstripes">
        
        {/* Left: Vintage 3D Traffic Light Buttons */}
        <div className="flex items-center gap-2" role="group" aria-label="Controles de ventana Mac OS X">
          <button
            type="button"
            onClick={() => onSelectSection('inicio')}
            title="Cerrar ventana / Ir a Inicio"
            aria-label="Cerrar ventana"
            className="w-3 h-3 traffic-btn traffic-red cursor-pointer group flex items-center justify-center focus-visible:outline-none"
          >
            <span className="opacity-0 group-hover:opacity-100 text-[8px] font-bold text-[#670000] leading-none select-none">×</span>
          </button>
          
          <button
            type="button"
            onClick={() => onSelectSection('perfil')}
            title="Minimizar / Ver Perfil"
            aria-label="Minimizar ventana"
            className="w-3 h-3 traffic-btn traffic-yellow cursor-pointer group flex items-center justify-center focus-visible:outline-none"
          >
            <span className="opacity-0 group-hover:opacity-100 text-[8px] font-bold text-[#6c4800] leading-none select-none">−</span>
          </button>
          
          <button
            type="button"
            onClick={() => onSelectSection('casos')}
            title="Expandir / Ver Casos"
            aria-label="Zoom ventana"
            className="w-3 h-3 traffic-btn traffic-green cursor-pointer group flex items-center justify-center focus-visible:outline-none"
          >
            <span className="opacity-0 group-hover:opacity-100 text-[8px] font-bold text-[#074f00] leading-none select-none">+</span>
          </button>
        </div>

        {/* Center: Window Document Title with Classic Drop Shadow */}
        <div className="flex items-center gap-2 text-xs font-sans font-bold text-zinc-800 drop-shadow-[0_1px_0_rgba(255,255,255,0.8)] truncate px-2">
          {/* Document Proxy Icon */}
          <span className="w-2.5 h-2.5 rounded-full bg-[#007aff] shadow-inner" aria-hidden="true" />
          <span className="truncate">Mitsoto Arellano — Service Design Studio</span>
          <span className="text-[10px] font-mono text-zinc-500 font-normal hidden sm:inline">({current.index}. {current.navLabel})</span>
        </div>

        {/* Right: Mac OS X Toolbar Pill Toggle */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="md:hidden p-1 text-zinc-700 hover:text-black focus-visible:outline-none cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
          </button>

          {/* Classic Pill Capsule Button */}
          <div 
            title="Barra de herramientas fija"
            className="hidden sm:block w-5 h-2 rounded-full bg-[#d4d4d8] border border-[#a1a1aa]"
            aria-hidden="true" 
          />
        </div>

      </div>

      {/* 2. Vintage Brushed Metal Window Toolbar */}
      <div className="px-4 py-2.5 bg-gradient-to-b from-[#e8e8e8] via-[#dedede] to-[#d2d2d2] flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        
        {/* Left: Previous / Next Brushed Navigation Buttons */}
        <div className="flex items-center gap-1">
          <div className="flex items-center mac-segmented-group rounded-md overflow-hidden p-0.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Ir a sección anterior: ${SECTIONS_CONFIG[current.prevId].navLabel}`}
              className="px-2 py-1 text-zinc-700 hover:text-black hover:bg-white/40 active:bg-black/10 transition-colors cursor-pointer border-r border-[#bebebe] focus-visible:outline-none"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Ir a siguiente sección: ${SECTIONS_CONFIG[current.nextId].navLabel}`}
              className="px-2 py-1 text-zinc-700 hover:text-black hover:bg-white/40 active:bg-black/10 transition-colors cursor-pointer focus-visible:outline-none"
            >
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <span className="text-[11px] font-mono text-zinc-600 font-medium ml-1 hidden lg:inline">
            SEC {current.index}
          </span>
        </div>

        {/* Center: Brushed Aluminum Segmented Control */}
        <nav 
          className="hidden md:flex items-center mac-segmented-group rounded-md p-0.5 text-xs font-sans select-none"
          aria-label="Vistas del sistema"
        >
          {navLinks.map((link, idx) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onSelectSection(link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3 py-1 text-xs font-medium transition-all duration-150 cursor-pointer flex items-center gap-1.5 focus-visible:outline-none ${
                  isActive
                    ? 'mac-segmented-btn-active font-bold rounded-xs'
                    : 'text-zinc-700 hover:text-black hover:bg-white/30'
                } ${idx > 0 && !isActive ? 'border-l border-[#b5b5b5]' : ''}`}
              >
                <span className={`text-[10px] font-mono ${isActive ? 'text-white' : 'text-zinc-500'}`}>
                  {link.number}
                </span>
                <span>{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Aqua Gel Action Buttons */}
        <div className="flex items-center gap-2 ml-auto sm:ml-0">
          <button
            type="button"
            onClick={onOpenResume}
            aria-label="Abrir Curriculum Vitae"
            className="aqua-btn-metal px-3 py-1 rounded-md text-xs font-sans font-medium flex items-center gap-1.5 cursor-pointer focus-visible:outline-none"
          >
            <FileText className="w-3 h-3 text-zinc-600" aria-hidden="true" />
            <span>CV</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectSection('contacto')}
            className="aqua-btn-blue px-3.5 py-1 rounded-md text-xs font-sans font-bold flex items-center gap-1 cursor-pointer focus-visible:outline-none"
          >
            <span>Contactar</span>
            <ArrowUpRight className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
          </button>
        </div>

      </div>

      {/* Mobile Drawer (Mac OS X style) */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#e4e4e4] border-t border-[#bebebe] p-3 space-y-1 animate-in slide-in-from-top-2 duration-150">
          <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider pb-1 mb-1 border-b border-[#cecece]">
            Seleccionar Vista
          </div>
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => {
                  onSelectSection(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-sans flex items-center justify-between ${
                  isActive ? 'aqua-btn-blue font-bold' : 'text-zinc-800 hover:bg-white/50'
                }`}
              >
                <span>{link.number} · {link.label}</span>
                {isActive && <span className="text-white text-[10px]">● Activo</span>}
              </button>
            );
          })}
        </div>
      )}

    </div>
  );
};
