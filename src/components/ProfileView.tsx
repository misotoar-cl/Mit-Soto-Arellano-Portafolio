import React from 'react';
import { ActiveSection } from '../data/sectionsData';
import { PERSONAL_INFO, EXPERIENCE_TIMELINE } from '../data/portfolioData';
import { FileText, ArrowRight, User, Check, Laptop } from 'lucide-react';

interface ProfileViewProps {
  onOpenResume: () => void;
  onSelectSection: (section: ActiveSection) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ onOpenResume, onSelectSection }) => {
  const skillCategories = [
    {
      title: 'Service Design',
      items: ['Service Blueprints', 'Customer Journey Maps', 'Shadowing Operativo', 'Modelos AS-IS / TO-BE', 'Entrevistas en Terreno'],
    },
    {
      title: 'Estrategia & Lean',
      items: ['Facilitación de Lean Inception', 'Definición de MVP', 'Priorización por Valor de Negocio', 'Secuenciador de Olas', 'Métricas & OKRs'],
    },
    {
      title: 'AI First & Delivery',
      items: ['Síntesis de Investigación con IA', 'Criterios BDD / Gherkin', 'Design Systems', 'Handoff Ágil a Desarrollo', 'Análisis Semántico'],
    },
  ];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-8 max-w-5xl mx-auto" aria-labelledby="profile-title">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 mb-8 border-b border-[#d8dde4] gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-sans font-medium text-zinc-600 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#a55eea]" aria-hidden="true" />
            <span className="font-semibold text-zinc-900">Perfil & Trayectoria</span>
            <span className="text-zinc-400">·</span>
            <span>Address Book & Perfil</span>
          </div>
          <h1 id="profile-title" className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk']">
            Acerca de Mitsoto
          </h1>
        </div>

        <button
          type="button"
          onClick={onOpenResume}
          className="aqua-btn-metal px-3.5 py-1.5 rounded-md text-xs font-sans font-medium text-zinc-800 flex items-center gap-1.5 cursor-pointer self-start sm:self-auto focus-visible:outline-none transition-transform active:scale-95"
        >
          <FileText className="w-3.5 h-3.5 text-zinc-600" aria-hidden="true" />
          <span>Ver CV Completo</span>
        </button>
      </div>

      {/* "About This Mac" / System Profiler Profile Card */}
      <div className="p-6 sm:p-7 rounded-xl bg-gradient-to-b from-white to-[#f4f6f9] border border-[#cbd0d8] shadow-xs mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Identity */}
          <div className="lg:col-span-8 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono text-[#007aff] font-bold">
              <Laptop className="w-4 h-4" aria-hidden="true" />
              <span>{PERSONAL_INFO.title}</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold font-sans text-zinc-900">
              {PERSONAL_INFO.name}
            </h2>

            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-light">
              Más de 10 años articulando el diseño de servicios digitales en banca, salud, retail y tecnología. Mi enfoque une la investigación cualitativa en terreno (shadowing y entrevistas con Focal Points) con la facilitación intensiva de Lean Inceptions y la adopción de flujos asistidos por IA.
            </p>
          </div>

          {/* System Specs List */}
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#d8dde4] lg:pl-6 pt-4 lg:pt-0 space-y-2 text-xs font-sans">
            <div className="flex justify-between py-0.5 border-b border-[#e8ecf1]">
              <span className="text-zinc-500">Ubicación:</span>
              <span className="text-zinc-800 font-medium">{PERSONAL_INFO.location}</span>
            </div>
            <div className="flex justify-between py-0.5 border-b border-[#e8ecf1]">
              <span className="text-zinc-500">Experiencia:</span>
              <span className="text-[#007aff] font-bold">10+ Años</span>
            </div>
            <div className="flex justify-between py-0.5 border-b border-[#e8ecf1]">
              <span className="text-zinc-500">Modalidad:</span>
              <span className="text-zinc-800 font-medium">Remoto / Hitos</span>
            </div>
            <div className="flex justify-between py-0.5">
              <span className="text-zinc-500">Disponibilidad:</span>
              <span className="text-emerald-600 font-bold">Inmediata</span>
            </div>
          </div>

        </div>
      </div>

      {/* 3 Core Skill Categories */}
      <div className="mb-8">
        <div className="text-xs font-sans uppercase tracking-wider text-zinc-600 mb-3 font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#007aff]" aria-hidden="true" />
          <span>Capacidades Principales</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {skillCategories.map((cat) => (
            <div key={cat.title} className="p-4 sm:p-5 rounded-xl bg-white border border-[#cbd0d8] shadow-2xs">
              <h3 className="text-sm font-bold font-sans text-zinc-900 mb-3 pb-2 border-b border-[#e8ecf1] flex items-center justify-between">
                <span>{cat.title}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#007aff]" aria-hidden="true" />
              </h3>
              <ul className="space-y-1.5 text-xs font-sans text-zinc-700">
                {cat.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#007aff] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* System Revision Log / Timeline */}
      <div className="rounded-xl bg-gradient-to-b from-[#fdfdfd] to-[#f4f5f8] border border-[#cbd0d8] p-5 sm:p-6 shadow-xs mb-8">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#d8dde4] text-xs font-sans">
          <span className="font-bold text-zinc-800 uppercase tracking-wider text-[11px] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#007aff]" aria-hidden="true" />
            <span>Registro de Trayectoria</span>
          </span>
          <span className="text-zinc-500 font-mono text-[11px]">[ 2014 – Presente ]</span>
        </div>

        <div className="space-y-4">
          {EXPERIENCE_TIMELINE.map((exp, idx) => (
            <div
              key={idx}
              className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-[#e2e5eb] last:border-b-0 last:pb-0"
            >
              <div>
                <h3 className="text-sm font-bold font-sans text-zinc-900">
                  {exp.role}
                </h3>
                <div className="text-xs text-zinc-500 font-sans mt-0.5">
                  {exp.company} · {exp.location}
                </div>
              </div>
              <div className="text-xs font-mono text-[#007aff] sm:text-right shrink-0 font-semibold">
                {exp.period}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Strip */}
      <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-b from-white to-[#eceff4] border border-[#cbd0d8] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-xs text-zinc-700 font-medium">
          ¿Interesado en colaborar o contratar para una iniciativa estratégica?
        </div>
        <button
          type="button"
          onClick={() => onSelectSection('contacto')}
          className="aqua-btn-blue px-5 py-2 rounded-md text-xs font-sans font-bold flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none transition-transform active:scale-95 whitespace-nowrap"
        >
          <span>Ir a Contacto</span>
          <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
        </button>
      </div>

    </section>
  );
};
