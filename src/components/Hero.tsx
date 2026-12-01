import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ActiveSection } from '../data/sectionsData';
import { ArrowRight, Copy, Check, FileText, Sparkles, Compass, Folder, Target, Rocket, Layers } from 'lucide-react';

interface HeroProps {
  onOpenResume: () => void;
  onSelectSection: (section: ActiveSection) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onSelectSection }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const phases = [
    { num: '01', name: 'Diagnóstico', desc: 'Mapeo AS-IS y terreno', icon: Compass },
    { num: '02', name: 'Discovery', desc: 'Del problema al backlog', icon: Folder },
    { num: '03', name: 'Estrategia', desc: 'Priorización por valor', icon: Target },
    { num: '04', name: 'Inception', desc: 'Alcance y MVP ágil', icon: Layers },
    { num: '05', name: 'Delivery', desc: 'Acompañamiento con datos', icon: Rocket },
  ];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-8 max-w-5xl mx-auto" aria-labelledby="hero-title">
      
      {/* Vintage Mac OS X System Capsule Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#f0f0f2] border border-[#d1d5db] text-[11px] font-sans font-medium text-zinc-800 mb-6">
        <span className="w-2 h-2 rounded-full bg-[#007aff]" aria-hidden="true" />
        <span>Service Design & Experiencias</span>
        <span className="text-zinc-400">·</span>
        <span className="text-[#007aff] font-semibold flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-[#007aff]" aria-hidden="true" />
          AI First Integration
        </span>
      </div>

      {/* Core Value Statement */}
      <div className="space-y-4 mb-8">
        <h1 
          id="hero-title"
          className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-[1.15] text-balance"
        >
          “Diseño experiencias”, la clave para{' '}
          <span className="text-[#0060d4] underline decoration-[#007aff]/60 decoration-2 underline-offset-4">
            transformar y digitalizar
          </span>{' '}
          servicios o descubrir productos.
        </h1>

        <p className="text-base sm:text-lg text-zinc-600 font-light leading-relaxed max-w-3xl">
          Maximizando el beneficio para las personas y el negocio mediante investigación empírica en terreno y un enfoque riguroso <strong className="font-semibold text-zinc-900">AI First</strong> en todo el ciclo del servicio.
        </p>
      </div>

      {/* Flat Action Buttons */}
      <div className="flex flex-wrap items-center gap-3 mb-12">
        <button
          type="button"
          onClick={() => onSelectSection('casos')}
          className="aqua-btn-blue px-4 py-2 rounded-md text-xs font-sans font-semibold flex items-center gap-2 cursor-pointer focus-visible:outline-none transition-transform active:scale-95"
        >
          <span>Ver Casos de Estudio</span>
          <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onSelectSection('contacto')}
          className="aqua-btn-metal px-4 py-2 rounded-md text-xs font-sans font-semibold text-zinc-800 flex items-center gap-2 cursor-pointer focus-visible:outline-none transition-transform active:scale-95"
        >
          <span>Iniciar Contacto</span>
        </button>

        <button
          type="button"
          onClick={onOpenResume}
          className="aqua-btn-metal px-3.5 py-2 rounded-md text-xs font-sans font-medium text-zinc-700 flex items-center gap-1.5 cursor-pointer focus-visible:outline-none transition-transform active:scale-95"
        >
          <FileText className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
          <span>Curriculum Vitae</span>
        </button>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="aqua-btn-metal px-3 py-2 rounded-md text-xs font-mono text-zinc-600 hover:text-zinc-900 transition-colors cursor-pointer focus-visible:outline-none"
          aria-label="Copiar email de contacto"
        >
          {copiedEmail ? (
            <span className="flex items-center gap-1.5 text-[#007aff] font-bold">
              <Check className="w-3.5 h-3.5 text-[#007aff]" aria-hidden="true" />
              <span>Copiado</span>
            </span>
          ) : (
            <span className="flex items-center gap-1.5">
              <Copy className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
              <span>{PERSONAL_INFO.email}</span>
            </span>
          )}
        </button>
      </div>

      {/* Mac OS X Preferences-style Metrics Ledger */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
        {PERSONAL_INFO.stats.map((stat, idx) => (
          <div 
            key={idx} 
            className="p-3.5 rounded-lg bg-gradient-to-b from-white to-[#f4f5f7] border border-[#d2d5db] shadow-2xs"
          >
            <div className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] text-[#0f6fe4] tabular-nums">
              {stat.value}
            </div>
            <div className="text-[11px] font-sans text-zinc-600 font-medium uppercase tracking-wider mt-0.5">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* 5-Phase Process Pane (Classic System Preferences Style) */}
      <div className="rounded-xl bg-gradient-to-b from-[#fdfdfd] to-[#f2f4f7] border border-[#cbd0d8] p-5 sm:p-6 shadow-xs">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#d8dde4] text-xs font-sans">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#007aff]" aria-hidden="true" />
            <span className="font-bold text-zinc-800 uppercase tracking-wider text-[11px]">Ciclo de Trabajo Operativo</span>
          </div>
          <button
            type="button"
            onClick={() => onSelectSection('enfoque')}
            className="text-[#007aff] hover:underline flex items-center gap-1 text-[11px] font-semibold cursor-pointer focus-visible:outline-none"
          >
            <span>Ver Metodología</span>
            <ArrowRight className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {phases.map((p) => {
            const IconComp = p.icon;
            return (
              <div 
                key={p.num} 
                className="p-3 rounded-lg bg-white border border-[#e2e5eb] shadow-2xs hover:border-[#007aff]/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono text-[#007aff] font-bold">{p.num}</span>
                  <IconComp className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                </div>
                <span className="text-sm font-bold font-sans text-zinc-900 block">{p.name}</span>
                <p className="text-[11px] text-zinc-500 font-sans mt-0.5 leading-snug">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
};
