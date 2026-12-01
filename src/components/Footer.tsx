import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ActiveSection } from '../data/sectionsData';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  activeSection: ActiveSection;
  onSelectSection: (section: ActiveSection) => void;
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  activeSection,
  onSelectSection,
  onOpenResume,
}) => {
  const scrollToTop = () => {
    onSelectSection('inicio');
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const footerLinks: { id: ActiveSection; num: string; label: string }[] = [
    { id: 'inicio', num: '00', label: 'Inicio' },
    { id: 'enfoque', num: '01', label: 'Enfoque' },
    { id: 'casos', num: '02', label: 'Casos' },
    { id: 'perfil', num: '03', label: 'Perfil' },
    { id: 'contacto', num: '04', label: 'Contacto' },
  ];

  return (
    <footer 
      role="contentinfo" 
      aria-label="Pie de ventana de estado Mac OS X"
      className="bg-gradient-to-b from-[#e8e8e8] to-[#d6d6d6] border-t border-[#bebebe] px-4 sm:px-6 py-3 text-zinc-600 text-xs font-sans select-none"
    >
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px]">
        
        {/* Left: Window Status summary */}
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#007aff]" aria-hidden="true" />
          <span className="font-semibold text-zinc-800">
            Mitsoto Arellano
          </span>
          <span className="text-zinc-400">·</span>
          <span className="text-zinc-600">Service Design Studio (v10.4 Tiger)</span>
        </div>

        {/* Center: Quick navigation links */}
        <nav className="flex flex-wrap items-center gap-3 sm:gap-4" aria-label="Navegación de estado">
          {footerLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => {
                  onSelectSection(link.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`transition-colors cursor-pointer ${
                  isActive ? 'text-[#0060d4] font-bold underline' : 'text-zinc-600 hover:text-black'
                }`}
              >
                <span>{link.label}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={onOpenResume}
            className="text-zinc-600 hover:text-black transition-colors cursor-pointer border-l border-zinc-400 pl-3"
          >
            Curriculum
          </button>
        </nav>

        {/* Right: Scroll to top & copyright */}
        <div className="flex items-center gap-3">
          <span className="text-zinc-500 font-mono text-[10px]">
            © {new Date().getFullYear()} {PERSONAL_INFO.legalName}
          </span>
          
          <button
            type="button"
            onClick={scrollToTop}
            className="aqua-btn-metal px-2 py-0.5 rounded-sm text-[10px] font-sans font-medium flex items-center gap-1 cursor-pointer focus-visible:outline-none"
            title="Volver a la cabecera"
          >
            <ArrowUp className="w-3 h-3 text-zinc-600" aria-hidden="true" />
            <span>Inicio</span>
          </button>
        </div>

      </div>
    </footer>
  );
};
