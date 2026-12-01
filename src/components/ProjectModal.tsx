import React, { useEffect, useRef } from 'react';
import { Project } from '../types/portfolio';
import { ProjectPreviewVisual } from './ProjectPreviewVisual';
import { ArrowRight, X } from 'lucide-react';
import { ActiveSection } from '../data/sectionsData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectSection?: (section: ActiveSection) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onSelectSection }) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      setTimeout(() => closeButtonRef.current?.focus(), 50);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 overflow-y-auto bg-black/50 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
      role="presentation"
    >
      <div 
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        aria-describedby="project-modal-desc"
        className="relative w-full max-w-4xl bg-[#f7f8fa] text-zinc-900 rounded-xl mac-sheet-shadow overflow-hidden max-h-[92vh] flex flex-col my-auto border border-[#b2b2b2]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Vintage Mac OS X Sheet Titlebar with Traffic Lights */}
        <div className="h-10 px-4 bg-gradient-to-b from-[#ececec] via-[#e2e2e2] to-[#d4d4d4] border-b border-[#bebebe] mac-pinstripes flex items-center justify-between shrink-0 select-none">
          <div className="flex items-center gap-3">
            {/* Traffic Lights */}
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <button 
                type="button"
                onClick={onClose}
                className="w-3 h-3 traffic-btn traffic-red cursor-pointer focus-visible:outline-none"
                aria-label="Cerrar ventana de proyecto"
              />
              <span className="w-3 h-3 traffic-btn traffic-yellow opacity-60" />
              <span className="w-3 h-3 traffic-btn traffic-green opacity-60" />
            </div>

            <div className="text-xs font-sans font-bold text-zinc-800 flex items-center gap-1.5 truncate">
              <span className="text-[#007aff] uppercase font-bold text-[11px]">{project.challengeType}</span>
              <span className="text-zinc-400">/</span>
              <span className="text-zinc-700">{project.clientOrContext}</span>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            onClick={onClose}
            aria-label="Cerrar modal de detalles del proyecto"
            className="aqua-btn-metal px-3 py-0.5 rounded-md text-xs font-sans font-medium text-zinc-800 flex items-center gap-1 cursor-pointer focus-visible:outline-none"
          >
            <span>Cerrar</span>
            <kbd className="text-[10px] text-zinc-500 bg-black/5 px-1 rounded-xs">ESC</kbd>
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-6 bg-white">
          
          {/* Header Title & Tagline */}
          <div>
            <h2 id="project-modal-title" className="text-2xl sm:text-3xl font-bold text-zinc-900 font-['Space_Grotesk'] tracking-tight">
              {project.title}
            </h2>
            <p id="project-modal-desc" className="mt-1 text-xs sm:text-sm text-zinc-600 font-sans leading-relaxed">
              {project.tagline}
            </p>
          </div>

          {/* Preview Canvas */}
          <div className="h-60 sm:h-68 w-full rounded-lg border border-[#cbd0d8] overflow-hidden bg-[#fafbfd] shadow-inner">
            <ProjectPreviewVisual project={project} />
          </div>

          {/* Quantitative Impact Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 rounded-lg border border-[#cbd0d8] bg-gradient-to-b from-white to-[#f7f8fa] shadow-2xs overflow-hidden">
            {project.metrics.map((metric, idx) => (
              <div key={idx} className="p-3.5 border-b sm:border-b-0 sm:border-r border-[#cbd0d8] last:border-r-0">
                <span className="text-[10px] font-sans text-zinc-500 uppercase block font-semibold">{metric.label}</span>
                <span className="text-xl sm:text-2xl font-bold text-[#0060d4] font-['Space_Grotesk'] mt-0.5 block tabular-nums">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>

          {/* Problem vs Solution Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg border border-[#cbd0d8] bg-[#f9fafc]">
              <span className="text-[11px] font-sans uppercase tracking-wider text-[#d82b24] block mb-1.5 font-bold">
                01. El Desafío & Fricciones
              </span>
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed font-light">
                {project.challenge}
              </p>
            </div>

            <div className="p-4 rounded-lg border border-[#cbd0d8] bg-[#f9fafc]">
              <span className="text-[11px] font-sans uppercase tracking-wider text-[#148023] block mb-1.5 font-bold">
                02. La Solución de Servicio
              </span>
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed font-light">
                {project.solution}
              </p>
            </div>
          </div>

          {/* AI-First in Action */}
          <div className="p-4 rounded-lg border border-[#cbd0d8] bg-white shadow-2xs">
            <span className="text-[11px] font-sans uppercase tracking-wider text-zinc-900 block mb-2 font-bold">
              Aporte AI First en este Caso
            </span>
            <ul className="space-y-1.5 text-xs text-zinc-700 font-sans">
              {project.aiFirstHighlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#007aff] font-bold" aria-hidden="true">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Architecture & Facilitation Highlights */}
          <div>
            <h3 className="text-xs font-sans uppercase tracking-wider text-zinc-700 mb-2 font-bold">
              Aspectos Clave del Proceso
            </h3>
            <ul className="space-y-1.5 text-xs text-zinc-700 font-sans">
              {project.architectureHighlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-zinc-400 font-bold" aria-hidden="true">/</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Methodologies & Tools Used */}
          <div className="pt-3 border-t border-[#e2e5eb] text-[11px] text-zinc-500 font-sans">
            <span className="text-zinc-800 uppercase mr-2 font-bold">Metodologías:</span>
            {project.methodologiesAndTools.map((tech, idx) => (
              <React.Fragment key={tech}>
                <span className="text-zinc-700 font-medium">{tech}</span>
                {idx < project.methodologiesAndTools.length - 1 && <span className="mx-1.5 text-zinc-400" aria-hidden="true">/</span>}
              </React.Fragment>
            ))}
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="px-5 py-3 bg-[#ececec] border-t border-[#bebebe] flex items-center justify-between shrink-0 text-xs font-sans">
          <span className="text-zinc-600 text-[11px]">
            Mitsotoarellano.com · Mac OS X Inspector
          </span>

          <button
            type="button"
            onClick={() => {
              onClose();
              if (onSelectSection) {
                onSelectSection('contacto');
              }
            }}
            className="aqua-btn-blue px-4 py-1.5 rounded-md text-xs font-sans font-bold flex items-center gap-1.5 cursor-pointer focus-visible:outline-none"
          >
            <span>Conversar sobre este desafío</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
          </button>
        </div>

      </div>
    </div>
  );
};
