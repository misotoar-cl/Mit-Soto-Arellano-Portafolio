import React from 'react';
import { Project } from '../types/portfolio';
import { 
  Compass, Layers, Target, Rocket, Sparkles, 
  Smile, Frown, Meh
} from 'lucide-react';

interface ProjectPreviewVisualProps {
  project: Project;
}

export const ProjectPreviewVisual: React.FC<ProjectPreviewVisualProps> = ({ project }) => {
  switch (project.previewType) {
    case 'blueprint':
      return (
        <div 
          role="img" 
          aria-label={`Esquema Service Blueprint de ${project.title}: frontstage, línea de visibilidad y backstage`}
          className="w-full h-full bg-[#f8f7f4] p-3.5 flex flex-col justify-between select-none relative overflow-hidden font-mono text-[10px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-1.5 border-b border-[#e4e1d8] text-[11px] text-zinc-700">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-[#d9381e] block" aria-hidden="true" />
              <span className="text-zinc-900 font-bold uppercase tracking-wider text-[10px]">Service Blueprint</span>
            </div>
            <span className="text-[#d9381e] text-[9px] uppercase font-bold">AS-IS / TO-BE</span>
          </div>

          {/* Blueprint Rows: Frontstage, Visibility, Backstage */}
          <div className="space-y-1 my-1">
            <div className="p-1.5 bg-white border border-[#e4e1d8] flex items-center justify-between shadow-2xs">
              <span className="text-zinc-900 font-bold text-[9px]">FRONTSTAGE</span>
              <span className="text-zinc-600 text-[9px]">Onboarding Digital + Biometría</span>
            </div>

            <div className="relative py-0.5 flex items-center justify-center">
              <div className="w-full border-t border-dashed border-zinc-400" />
              <span className="absolute bg-[#f8f7f4] px-1.5 text-[7px] text-zinc-500 font-bold uppercase tracking-wider">
                LÍNEA DE VISIBILIDAD
              </span>
            </div>

            <div className="p-1.5 bg-white border border-[#e4e1d8] flex items-center justify-between shadow-2xs">
              <span className="text-[#d9381e] font-bold text-[9px]">BACKSTAGE</span>
              <span className="text-zinc-600 text-[9px]">Scoring Automatizado + OCR</span>
            </div>
          </div>

          {/* Footer metrics */}
          <div className="flex items-center justify-between text-zinc-600 pt-1.5 border-t border-[#e4e1d8] text-[8px] uppercase tracking-wider font-medium">
            <span>Trámites: 18d ➔ 48h</span>
            <span className="text-zinc-900 font-bold">Abandono: -42%</span>
          </div>
        </div>
      );

    case 'lean-inception':
      return (
        <div 
          role="img" 
          aria-label={`Esquema Lean Inception Sequencer de ${project.title}: Olas de alcance MVP`}
          className="w-full h-full bg-[#f8f7f4] p-3.5 flex flex-col justify-between select-none relative overflow-hidden text-[10px] font-mono"
        >
          <div className="flex items-center justify-between pb-1.5 border-b border-[#e4e1d8] text-[11px]">
            <div className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-zinc-900" aria-hidden="true" />
              <span className="font-bold text-zinc-900 uppercase tracking-wider text-[10px]">Lean Inception</span>
            </div>
            <span className="text-[#d9381e] text-[9px] uppercase font-bold">SECUENCIADOR</span>
          </div>

          {/* Simulated MVP Sequencer Waves */}
          <div className="space-y-1.5 my-1">
            <div className="p-1.5 bg-white border border-[#e4e1d8] shadow-2xs">
              <div className="flex items-center justify-between text-[9px] mb-1">
                <span className="font-bold text-[#d9381e]">OLA 1 — MVP CRÍTICO</span>
                <span className="text-zinc-500">Sprints 1-4</span>
              </div>
              <div className="flex flex-wrap gap-1 text-[8px] text-zinc-700">
                <span className="bg-[#f0ede6] px-1.5 py-0.5 border border-[#e4e1d8]">Cita WebRTC</span>
                <span className="bg-[#f0ede6] px-1.5 py-0.5 border border-[#e4e1d8]">Receta QR</span>
                <span className="bg-[#f0ede6] px-1.5 py-0.5 border border-[#e4e1d8]">Firma Digital</span>
              </div>
            </div>

            <div className="p-1.5 bg-white border border-[#e4e1d8] shadow-2xs">
              <div className="flex items-center justify-between text-[9px] mb-1">
                <span className="font-bold text-zinc-800">OLA 2 — INCREMENTO</span>
                <span className="text-zinc-500">Sprints 5-8</span>
              </div>
              <div className="flex flex-wrap gap-1 text-[8px] text-zinc-600">
                <span className="bg-[#f0ede6] px-1.5 py-0.5 border border-[#e4e1d8]">Historial HL7</span>
                <span className="bg-[#f0ede6] px-1.5 py-0.5 border border-[#e4e1d8]">Recordatorios</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-zinc-600 pt-1.5 border-t border-[#e4e1d8] text-[8px] uppercase tracking-wider font-medium">
            <span>18 Stakeholders</span>
            <span className="text-zinc-900 font-bold">Lanzamiento: 12 sem</span>
          </div>
        </div>
      );

    case 'strategy-matrix':
      return (
        <div 
          role="img" 
          aria-label={`Matriz de Estrategia y Portafolio de ${project.title}`}
          className="w-full h-full bg-[#f8f7f4] p-3.5 flex flex-col justify-between select-none relative overflow-hidden text-[10px] font-mono"
        >
          <div className="flex items-center justify-between pb-1.5 border-b border-[#e4e1d8] text-[11px]">
            <div className="flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-zinc-900" aria-hidden="true" />
              <span className="font-bold text-zinc-900 uppercase tracking-wider text-[10px]">Estrategia & Portafolio</span>
            </div>
            <span className="text-[#d9381e] text-[9px] uppercase font-bold">RICE SCORE</span>
          </div>

          {/* 2x2 Matrix simulator */}
          <div className="grid grid-cols-2 gap-1.5 my-1 text-[8px]">
            <div className="p-2 bg-white border border-[#e4e1d8] flex flex-col justify-between shadow-2xs">
              <span className="text-[#d9381e] font-bold uppercase tracking-wider">ALTO VALOR</span>
              <span className="text-zinc-800 mt-0.5 leading-snug">Devolución en Tienda</span>
              <span className="text-zinc-900 font-mono mt-0.5 font-bold">Prioridad Q1</span>
            </div>
            <div className="p-2 bg-white border border-[#e4e1d8] flex flex-col justify-between shadow-2xs">
              <span className="text-zinc-500 font-bold uppercase tracking-wider">HORIZONTE 2</span>
              <span className="text-zinc-700 mt-0.5 leading-snug">Lockers Autónomos</span>
              <span className="text-zinc-600 font-mono mt-0.5">Planificación Q3</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-zinc-600 pt-1.5 border-t border-[#e4e1d8] text-[8px] uppercase tracking-wider font-medium">
            <span>32 Iniciativas</span>
            <span className="text-zinc-900 font-bold">NPS: +24 pts</span>
          </div>
        </div>
      );

    case 'cjm':
      return (
        <div 
          role="img" 
          aria-label={`Customer Journey Emocional de ${project.title}: Siniestro, Tracking App y Resolución`}
          className="w-full h-full bg-[#f8f7f4] p-3.5 flex flex-col justify-between select-none relative overflow-hidden text-[10px] font-mono"
        >
          <div className="flex items-center justify-between pb-1.5 border-b border-[#e4e1d8] text-[11px]">
            <div className="flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-zinc-900" aria-hidden="true" />
              <span className="font-bold text-zinc-900 uppercase tracking-wider text-[10px]">Customer Journey</span>
            </div>
            <span className="text-[#d9381e] text-[9px] uppercase font-bold">CJM EMOCIONAL</span>
          </div>

          {/* CJM Phases: Siniestro -> Llamada -> Taller -> Solución */}
          <div className="grid grid-cols-3 gap-1 my-1 text-[8px] text-center">
            <div className="p-1.5 bg-white border border-[#e4e1d8] shadow-2xs">
              <div className="text-zinc-900 font-bold uppercase tracking-wider">1. Siniestro</div>
              <Frown className="w-3.5 h-3.5 text-[#d9381e] mx-auto mt-1" aria-hidden="true" />
            </div>
            <div className="p-1.5 bg-white border border-[#e4e1d8] shadow-2xs">
              <div className="text-zinc-900 font-bold uppercase tracking-wider">2. Tracking</div>
              <Meh className="w-3.5 h-3.5 text-amber-600 mx-auto mt-1" aria-hidden="true" />
            </div>
            <div className="p-1.5 bg-white border border-[#e4e1d8] shadow-2xs">
              <div className="text-zinc-900 font-bold uppercase tracking-wider">3. Solución</div>
              <Smile className="w-3.5 h-3.5 text-emerald-600 mx-auto mt-1" aria-hidden="true" />
            </div>
          </div>

          <div className="flex items-center justify-between text-zinc-600 pt-1.5 border-t border-[#e4e1d8] text-[8px] uppercase tracking-wider font-medium">
            <span>-58% Llamadas</span>
            <span className="text-zinc-900 font-bold">Score: 4.7/5.0</span>
          </div>
        </div>
      );

    case 'delivery-mvp':
      return (
        <div 
          role="img" 
          aria-label={`Esquema de Delivery de MVP y Design System de ${project.title}`}
          className="w-full h-full bg-[#f8f7f4] p-3.5 flex flex-col justify-between select-none relative overflow-hidden text-[10px] font-mono"
        >
          <div className="flex items-center justify-between pb-1.5 border-b border-[#e4e1d8] text-[11px]">
            <div className="flex items-center gap-1.5">
              <Rocket className="w-3.5 h-3.5 text-zinc-900" aria-hidden="true" />
              <span className="font-bold text-zinc-900 uppercase tracking-wider text-[10px]">Delivery de MVP</span>
            </div>
            <span className="text-[#d9381e] text-[9px] uppercase font-bold">DESIGN SYSTEM</span>
          </div>

          <div className="space-y-1 my-1">
            <div className="p-1.5 bg-white border border-[#e4e1d8] flex items-center justify-between text-[8px] shadow-2xs">
              <span className="text-zinc-700">Tokens: Color, Tipo, Espacios</span>
              <span className="text-zinc-900 font-bold">60+ Componentes</span>
            </div>
            <div className="p-1.5 bg-white border border-[#e4e1d8] flex items-center justify-between text-[8px] shadow-2xs">
              <span className="text-zinc-700">Design QA & Accesibilidad</span>
              <span className="text-[#d9381e] font-bold">100% WCAG AA</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-zinc-600 pt-1.5 border-t border-[#e4e1d8] text-[8px] uppercase tracking-wider font-medium">
            <span>Onboarding: 15 min</span>
            <span className="text-zinc-900 font-bold">SUS: 86/100</span>
          </div>
        </div>
      );

    case 'ai-discovery':
    default:
      return (
        <div 
          role="img" 
          aria-label={`AI First Insight Clustering de ${project.title}`}
          className="w-full h-full bg-[#f8f7f4] p-3.5 flex flex-col justify-between select-none relative overflow-hidden font-mono text-[10px]"
        >
          <div className="flex items-center justify-between pb-1.5 border-b border-[#e4e1d8] text-[11px]">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#d9381e]" aria-hidden="true" />
              <span className="font-bold text-zinc-900 uppercase tracking-wider text-[10px]">AI Insight Mining</span>
            </div>
            <span className="text-[#d9381e] text-[9px] uppercase font-bold">NLP SÍNTESIS</span>
          </div>

          <div className="p-2 bg-white border border-[#e4e1d8] text-[8px] space-y-1 text-zinc-700 shadow-2xs">
            <div><span className="text-[#d9381e] font-bold">Cluster 1:</span> Requisitos notariales excesivos</div>
            <div><span className="text-zinc-900 font-bold">HMW:</span> ¿Cómo validar identidad en terreno?</div>
            <div className="text-zinc-600">Hipótesis: Ventanilla única digital con biometría</div>
          </div>

          <div className="flex items-center justify-between text-zinc-600 pt-1.5 border-t border-[#e4e1d8] text-[8px] uppercase tracking-wider font-medium">
            <span>Horas, no semanas</span>
            <span className="text-zinc-900 font-bold">-80% Presencial</span>
          </div>
        </div>
      );
  }
};
