import React, { useState } from 'react';
import { ActiveSection } from '../data/sectionsData';
import { PRODUCT_DISCOVERY_MANIFESTO, STRATEGY_MANIFESTO, LEAN_INCEPTION_MANIFESTO } from '../data/portfolioData';
import { LeanValueTreeVisual } from './LeanValueTreeVisual';
import { LeanInceptionVisual } from './LeanInceptionVisual';
import { 
  ArrowRight, 
  Compass, 
  Target, 
  Layers, 
  Users, 
  HeartHandshake, 
  AlertTriangle, 
  Coins, 
  TrendingUp, 
  Quote, 
  Sparkles,
  ExternalLink,
  GitBranch,
  Search,
  Briefcase,
  Cpu,
  CheckCircle2,
  Clock,
  ShieldCheck,
  FileCheck2,
  Workflow,
  Eye,
  Check
} from 'lucide-react';

interface EnfoqueSectionProps {
  onSelectSection: (section: ActiveSection) => void;
}

export const EnfoqueSection: React.FC<EnfoqueSectionProps> = ({ onSelectSection }) => {
  // Selector for which deep-dive to view: 'lean-inception' | 'estrategia' | 'discovery' | 'todos'
  const [activeDossier, setActiveDossier] = useState<'lean-inception' | 'estrategia' | 'discovery' | 'todos'>('lean-inception');
  const [discoveryFilter, setDiscoveryFilter] = useState<'todos' | 'por-que' | 'entregables'>('todos');

  const pillars = [
    {
      num: '01',
      title: 'Diagnóstico en Terreno (AS-IS)',
      desc: 'Mapeo con Focal Point estratégico, entrevistas en profundidad y shadowing operativo para levantar la realidad de los procesos sin sesgos.',
      output: 'Modelo AS-IS & Mapa de Cuellos de Botella',
      icon: Compass,
    },
    {
      num: '02',
      title: 'Discovery & Estrategia',
      desc: 'Conectando las necesidades reales de los usuarios con la viabilidad técnica y los objetivos de rentabilidad del negocio.',
      output: 'Definición de Oportunidades & Priorización',
      icon: Target,
    },
    {
      num: '03',
      title: 'Lean Inception & Delivery MVP',
      desc: 'Alineación intensiva de equipos para acordar la visión, personas, jornadas y el secuenciador de valor del producto.',
      output: 'Visión de Producto & Backlog de MVP',
      icon: Layers,
    },
  ];

  const challenges = [
    {
      num: '01',
      title: 'Diagnóstico de Problemáticas Complejas',
      summary: 'Articulación de equipos y procesos para desenredar servicios desconectados o ineficientes.',
    },
    {
      num: '02',
      title: 'Fase de Product Discovery',
      summary: 'Traducción de incertidumbres y problemas de negocio en requerimientos claros y accionables.',
    },
    {
      num: '03',
      title: 'Facilitación de Lean Inception',
      summary: 'Talleres colaborativos para alinear negocio, diseño y tecnología en torno a un MVP viable.',
    },
    {
      num: '04',
      title: 'Delivery Asistido por IA',
      summary: 'Acompañamiento continuo con síntesis cualitativa acelerada y optimización gobernada por datos.',
    },
  ];

  const deliverableIcons: Record<string, React.ElementType> = {
    personas: Users,
    cjm: Compass,
    blueprint: Layers,
    'mapa-empatia': HeartHandshake,
  };

  const whyIcons: Record<string, React.ElementType> = {
    desperdicio: Coins,
    hipotesis: AlertTriangle,
    impacto: TrendingUp,
  };

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-8 max-w-5xl mx-auto" aria-labelledby="enfoque-title">
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 mb-8 border-b border-[#d8dde4] gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-sans font-medium text-zinc-600 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#ff9f43]" aria-hidden="true" />
            <span className="font-semibold text-zinc-900">Enfoque de Servicio</span>
            <span className="text-zinc-400">·</span>
            <span>Rigor Cualitativo & Terreno</span>
          </div>
          <h1 id="enfoque-title" className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk']">
            Diagnóstico & Transformación
          </h1>
        </div>

        <p className="text-xs sm:text-sm text-zinc-600 font-sans max-w-sm">
          Del levantamiento empírico en terreno a la entrega de valor medible.
        </p>
      </div>

      {/* 2. 3 Pillars as Vintage Mac OS X Panes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {pillars.map((pillar) => {
          const IconComp = pillar.icon;
          return (
            <div
              key={pillar.num}
              className="p-5 rounded-xl bg-gradient-to-b from-white to-[#f6f7fa] border border-[#cbd0d8] shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#e2e5eb]">
                  <span className="text-xs font-mono text-[#007aff] font-bold">
                    FASE {pillar.num}
                  </span>
                  <div className="w-6 h-6 rounded-full bg-[#f0f4fa] border border-[#d2d8e4] flex items-center justify-center text-[#007aff]">
                    <IconComp className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </div>

                <h2 className="text-base font-bold font-sans text-zinc-900 tracking-tight mb-2">
                  {pillar.title}
                </h2>

                <p className="text-xs text-zinc-600 leading-relaxed mb-4">
                  {pillar.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-[#e2e5eb] text-[11px] font-sans">
                <span className="text-zinc-500 uppercase text-[10px] block font-semibold">Entregable:</span>
                <span className="text-zinc-800 font-medium">{pillar.output}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. DOSSIER SELECTOR BAR (Lean Inception vs. Estrategia & LVT vs. Product Discovery) */}
      <div className="mb-6 p-2 rounded-xl bg-[#f0f1f4] border border-[#d2d8e2] flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs font-sans">
        <div className="flex items-center gap-2 px-2">
          <span className="w-2 h-2 rounded-full bg-[#007aff]" aria-hidden="true" />
          <span className="font-bold text-zinc-800 uppercase tracking-wider text-[11px] font-mono">
            Profundización Metodológica:
          </span>
        </div>

        <div className="flex flex-wrap items-center mac-segmented-group rounded-md p-0.5">
          <button
            type="button"
            onClick={() => setActiveDossier('lean-inception')}
            className={`px-3 py-1.5 rounded-xs transition-all cursor-pointer flex items-center gap-1.5 focus-visible:outline-none ${
              activeDossier === 'lean-inception' ? 'mac-segmented-btn-active font-bold' : 'text-zinc-700 hover:text-black'
            }`}
          >
            <Workflow className="w-3.5 h-3.5 text-[#007aff]" aria-hidden="true" />
            <span>01.3 Lean Inception & MVP</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveDossier('estrategia')}
            className={`px-3 py-1.5 rounded-xs transition-all cursor-pointer flex items-center gap-1.5 focus-visible:outline-none ${
              activeDossier === 'estrategia' ? 'mac-segmented-btn-active font-bold' : 'text-zinc-700 hover:text-black'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5 text-[#ff9f43]" aria-hidden="true" />
            <span>01.2 Estrategia & LVT</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveDossier('discovery')}
            className={`px-3 py-1.5 rounded-xs transition-all cursor-pointer flex items-center gap-1.5 focus-visible:outline-none ${
              activeDossier === 'discovery' ? 'mac-segmented-btn-active font-bold' : 'text-zinc-700 hover:text-black'
            }`}
          >
            <Search className="w-3.5 h-3.5 text-[#00b894]" aria-hidden="true" />
            <span>01.1 Product Discovery</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveDossier('todos')}
            className={`px-3 py-1.5 rounded-xs transition-all cursor-pointer focus-visible:outline-none ${
              activeDossier === 'todos' ? 'mac-segmented-btn-active font-bold' : 'text-zinc-700 hover:text-black'
            }`}
          >
            <span>Ver Todos</span>
          </button>
        </div>
      </div>

      {/* ========================================================
          DOSSIER 01.3: FACILITACIÓN DE LEAN INCEPTION & MVP
         ======================================================== */}
      {(activeDossier === 'lean-inception' || activeDossier === 'todos') && (
        <div className="mb-14 rounded-2xl bg-white border border-[#cbd0d8] shadow-sm overflow-hidden animate-in fade-in duration-200">
          
          {/* Header Bar */}
          <div className="px-5 py-4 bg-gradient-to-b from-[#fbfbfb] to-[#f2f4f7] border-b border-[#d8dde4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#007aff]" aria-hidden="true" />
                <span className="text-[11px] font-mono font-bold text-[#007aff] uppercase tracking-wider">
                  01.3 · Facilitación Estratégica & Alineamiento de Producto
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-zinc-900 tracking-tight">
                {LEAN_INCEPTION_MANIFESTO.title}
              </h2>
            </div>

            <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded bg-[#e8f2ff] text-[#0060d4] border border-[#bcd7ff] self-start sm:self-auto">
              Convergencia de la Tríada
            </span>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            
            {/* 1. Filosofía de Facilitación: Confianza y Delicadeza Estratégica */}
            <div className="space-y-4">
              <div className="p-5 sm:p-6 rounded-xl bg-gradient-to-r from-[#f8fafc] via-[#f4f7fc] to-[#eef4ff] border border-[#d0e2ff] space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#007aff] uppercase tracking-wider">
                  <Workflow className="w-3.5 h-3.5 text-[#007aff]" aria-hidden="true" />
                  <span>Un Ejercicio de Confianza & Delicadeza Estratégica</span>
                </div>
                <p className="text-sm sm:text-base text-zinc-800 leading-relaxed font-light">
                  <strong className="font-semibold text-zinc-950">
                    Facilitar una Lean Inception es, ante todo, un ejercicio de confianza y delicadeza estratégica.
                  </strong>{' '}
                  Mi rol como facilitadora es guiar al equipo a través de un proceso donde la responsabilidad no es solo metodológica, sino humana: lograr el alineamiento real entre Negocio, Tecnología y Experiencia.
                </p>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-light">
                  Estas áreas suelen hablar lenguajes distintos, y mi objetivo es asegurar que, a pesar de sus diferencias, converjan en un acuerdo sólido que permita lanzar productos con propósito y agilidad.
                </p>
              </div>
            </div>

            {/* 2. El Éxito del Pre-work & Cápsula Conexión Discovery */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 border-b border-[#e5e7eb] gap-1">
                <h3 className="text-sm font-bold font-sans uppercase tracking-wider text-zinc-900 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff9f43]" aria-hidden="true" />
                  <span>El Pre-work como Factor Crítico de Éxito</span>
                </h3>
                <span className="text-[11px] font-mono text-zinc-500">Participación desde la Responsabilidad</span>
              </div>

              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed font-light">
                {LEAN_INCEPTION_MANIFESTO.preWorkPrinciple.description}
              </p>

              {/* Highlight Callout Quote connecting Discovery */}
              <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-r from-[#eef9f5] to-[#f4fbf8] border-l-4 border-l-[#00b894] border border-[#b2e5d5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-700 shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-emerald-800 uppercase tracking-wider block">
                      Conexión Fundamental de Metodologías
                    </span>
                    <blockquote className="text-sm sm:text-base font-medium text-emerald-950 italic">
                      "{LEAN_INCEPTION_MANIFESTO.preWorkPrinciple.experienceQuote}"
                    </blockquote>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveDossier('discovery')}
                  className="px-3.5 py-1.5 rounded-md bg-white border border-[#a0d8c7] text-xs font-sans font-bold text-emerald-900 hover:bg-emerald-50 transition-colors cursor-pointer self-start sm:self-auto shrink-0 flex items-center gap-1.5"
                >
                  <Search className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Ver Dossier Discovery</span>
                </button>
              </div>

              {/* Responsibilities of the Triad */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                {LEAN_INCEPTION_MANIFESTO.preWorkPrinciple.triad.map((area) => (
                  <div 
                    key={area.name} 
                    className="p-4 rounded-xl bg-[#fafbfc] border border-[#d8dde4] flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span 
                          className="text-[10px] font-mono font-bold px-2 py-0.5 rounded text-white"
                          style={{ backgroundColor: area.badgeColor }}
                        >
                          {area.name}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold font-sans text-zinc-900">
                        {area.role}
                      </h4>
                      <p className="text-[11px] text-zinc-600 leading-relaxed font-light">
                        <strong className="text-zinc-800 font-semibold block text-[10px] uppercase font-mono">Insumo Pre-work:</strong>
                        {area.preWorkRequirement}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-[#e8ecf1] text-[10px] text-zinc-500 font-sans">
                      <span className="text-red-700 font-semibold">Evita: </span>
                      <span>{area.pitfallToAvoid}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. El Marco de Alineamiento & El Secuenciador */}
            <div className="p-6 rounded-xl bg-gradient-to-b from-[#fbfcfd] to-[#f4f6fa] border border-[#cbd0d8] space-y-4">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#007aff]" />
                <h3 className="text-sm font-bold font-sans uppercase tracking-wider text-zinc-900">
                  La Lean Inception como Marco de Convergencia
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed font-light">
                La Lean Inception es un marco de alineamiento diseñado para converger las visiones de Negocio, Tecnología y Experiencia. El proceso comienza estableciendo una visión de producto compartida, identificando a los usuarios y los viajes (Customer Journeys) que buscamos impactar. A partir de ahí, definimos las funcionalidades críticas que permiten al usuario completar su flujo, entrando en una dinámica de priorización que culmina en el <strong className="font-semibold text-zinc-900">Secuenciador</strong>.
              </p>

              <div className="p-4 rounded-lg bg-white border border-[#d2d8e4] text-xs text-zinc-700 leading-relaxed font-light space-y-2">
                <div className="flex items-center gap-2 font-bold text-zinc-900">
                  <GitBranch className="w-3.5 h-3.5 text-[#007aff]" />
                  <span>El Rol Crítico del Secuenciador en Entornos Ágiles:</span>
                </div>
                <p>
                  Esta herramienta es vital en entornos ágiles: otorga un orden lógico a la construcción del producto, permitiendo gestionar la incertidumbre y madurar las definiciones pendientes (reglas de negocio, prototipos, etc.) de forma estructurada. El proceso cierra con el Canvas MVP, un artefacto que consolida los acuerdos, el cronograma y las métricas de éxito.
                </p>
              </div>
            </div>

            {/* 4. Los Tres Objetivos Clave */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 border-b border-[#e5e7eb] gap-1">
                <h3 className="text-sm font-bold font-sans uppercase tracking-wider text-zinc-900 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#007aff]" aria-hidden="true" />
                  <span>Los Tres Objetivos Clave de la Lean Inception</span>
                </h3>
                <span className="text-[11px] font-mono text-zinc-500">Síntesis Estratégica</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {LEAN_INCEPTION_MANIFESTO.threeCoreObjectives.map((obj, i) => (
                  <div 
                    key={obj.id}
                    className="p-5 rounded-xl bg-white border border-[#d8dde4] shadow-2xs hover:border-[#007aff] transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold text-[#007aff] uppercase tracking-wider bg-[#eef5ff] px-2 py-0.5 rounded border border-[#d0e2ff]">
                          0{i + 1} · {obj.badge}
                        </span>
                        <div className="w-6 h-6 rounded-md bg-[#f4f6fa] text-[#007aff] flex items-center justify-center">
                          {i === 0 && <Compass className="w-3.5 h-3.5" />}
                          {i === 1 && <GitBranch className="w-3.5 h-3.5" />}
                          {i === 2 && <Layers className="w-3.5 h-3.5" />}
                        </div>
                      </div>

                      <h4 className="text-base font-bold font-sans text-zinc-900">
                        {obj.name}
                      </h4>

                      <p className="text-xs text-zinc-700 leading-relaxed font-light">
                        {obj.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#f0f2f5] text-[11px] text-zinc-600 font-sans">
                      <strong className="text-zinc-900 font-semibold block text-[10px] uppercase font-mono mb-0.5">
                        Impacto Operativo:
                      </strong>
                      <span className="leading-tight block text-zinc-600">
                        {obj.tacticalAction}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Interactive Simulator Component (LeanInceptionVisual) */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between pb-2 border-b border-[#e5e7eb]">
                <h3 className="text-sm font-bold font-sans uppercase tracking-wider text-zinc-900 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff9f43]" aria-hidden="true" />
                  <span>Visualizador Interactivo: Tríada, Secuenciador & Canvas MVP</span>
                </h3>
                <span className="text-[11px] font-mono text-zinc-500">Explora las Olas y el Pre-work</span>
              </div>

              <LeanInceptionVisual />
            </div>

            {/* 6. Enfoque Agnóstico a la Metodología (Cierre) */}
            <div className="p-5 sm:p-6 rounded-xl bg-gradient-to-r from-[#fefbf6] to-[#f8f9fa] border-l-4 border-l-[#ff9f43] border border-[#eedfc9] space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#d97706] uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#d97706]" aria-hidden="true" />
                <span>Enfoque Agnóstico: El Valor de Diagnosticar el Contexto</span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-800 leading-relaxed font-light">
                {LEAN_INCEPTION_MANIFESTO.methodologyAgnosticClosing}
              </p>
            </div>

          </div>

        </div>
      )}

      {/* ========================================================
          DOSSIER 01.2: ESTRATEGIA & LEAN VALUE TREE (LVT)
         ======================================================== */}
      {(activeDossier === 'estrategia' || activeDossier === 'todos') && (
        <div className="mb-14 rounded-2xl bg-white border border-[#cbd0d8] shadow-sm overflow-hidden animate-in fade-in duration-200">
          
          {/* Header Bar */}
          <div className="px-5 py-4 bg-gradient-to-b from-[#fbfbfb] to-[#f2f4f7] border-b border-[#d8dde4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#ff9f43]" aria-hidden="true" />
                <span className="text-[11px] font-mono font-bold text-[#ff9f43] uppercase tracking-wider">
                  01.2 · Estrategia de Servicio & Arquitectura de Negocio
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-zinc-900 tracking-tight">
                {STRATEGY_MANIFESTO.title}
              </h2>
            </div>

            <a
              href="https://www.thoughtworks.com/insights/blog/lean-value-tree"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0060d4] hover:underline flex items-center gap-1.5 text-xs font-semibold self-start sm:self-auto"
            >
              <span>Referencia Thoughtworks</span>
              <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
            </a>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            
            {/* Tesis: El Service Designer como optimizador por esencia */}
            <div className="space-y-4">
              <p className="text-sm sm:text-base text-zinc-700 leading-relaxed font-light">
                <strong className="font-semibold text-zinc-900">
                  Para entender mi trabajo, es clave comprender el rol del Service Designer como optimizador por esencia.
                </strong>{' '}
                Nos formamos para mapear servicios y detectar oportunidades de innovación justo donde el proceso falla.
              </p>

              <div className="p-5 rounded-xl bg-[#f8fafc] border border-[#dce3ec] text-xs sm:text-sm text-zinc-700 leading-relaxed font-light">
                Al levantar un diagnóstico <strong className="font-semibold text-zinc-900 font-mono">‘As-Is’</strong>, no solo visualizamos el problema, sino que generamos las iniciativas que darán forma al portafolio de soluciones. Con este marco mental —el de{' '}
                <span className="text-[#0060d4] font-medium underline decoration-[#007aff]/40 underline-offset-2">
                  encontrar el problema para diseñar la mejora
                </span>
                — es que cobra sentido lo que exploramos en la estrategia.
              </div>
            </div>

            {/* Definición de Estrategia */}
            <div className="p-5 sm:p-6 rounded-xl bg-gradient-to-r from-[#eef5ff] to-[#f4f7fc] border border-[#d0e2ff] space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#007aff] uppercase tracking-wider">
                <Target className="w-3.5 h-3.5 text-[#007aff]" aria-hidden="true" />
                <span>La Estrategia como Capa Subyacente</span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-800 leading-relaxed font-light">
                <strong className="font-semibold text-zinc-900">
                  La estrategia no es un elemento aislado;
                </strong>{' '}
                es la capa subyacente que sostiene a toda organización, producto o proceso de transformación. Sin una hoja de ruta clara, alcanzar objetivos se vuelve un ejercicio errático y perdemos la capacidad de medir nuestro avance con consciencia.
              </p>
            </div>

            {/* Lean Value Tree Rationale */}
            <div className="space-y-3">
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed font-light">
                {STRATEGY_MANIFESTO.lvtRationale}
              </p>
            </div>

            {/* Interactive Visual Component: Lean Value Tree */}
            <div className="pt-2">
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-[#e5e7eb]">
                <h3 className="text-sm font-bold font-sans uppercase tracking-wider text-zinc-900 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff9f43]" aria-hidden="true" />
                  <span>Estructura Visual del Lean Value Tree (LVT)</span>
                </h3>
                <span className="text-[11px] font-mono text-zinc-500">Explorador Interactivo</span>
              </div>

              <LeanValueTreeVisual />
            </div>

          </div>

        </div>
      )}

      {/* ========================================================
          DOSSIER 01.1: PRODUCT DISCOVERY MANIFESTO
         ======================================================== */}
      {(activeDossier === 'discovery' || activeDossier === 'todos') && (
        <div className="mb-14 rounded-2xl bg-white border border-[#cbd0d8] shadow-sm overflow-hidden animate-in fade-in duration-200">
          
          {/* Header Bar */}
          <div className="px-5 py-4 bg-gradient-to-b from-[#fbfbfb] to-[#f2f4f7] border-b border-[#d8dde4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#007aff]" aria-hidden="true" />
                <span className="text-[11px] font-mono font-bold text-[#007aff] uppercase tracking-wider">
                  01.1 · Manifiesto de Investigación & Discovery
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-zinc-900 tracking-tight">
                {PRODUCT_DISCOVERY_MANIFESTO.title}
              </h2>
            </div>

            {/* Segmented Filter for Discovery Subsections */}
            <div className="flex items-center mac-segmented-group rounded-md p-0.5 text-xs font-sans self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setDiscoveryFilter('todos')}
                className={`px-3 py-1 rounded-xs transition-all cursor-pointer focus-visible:outline-none ${
                  discoveryFilter === 'todos' ? 'mac-segmented-btn-active font-bold' : 'text-zinc-600 hover:text-black'
                }`}
              >
                Completo
              </button>
              <button
                type="button"
                onClick={() => setDiscoveryFilter('por-que')}
                className={`px-3 py-1 rounded-xs transition-all cursor-pointer focus-visible:outline-none ${
                  discoveryFilter === 'por-que' ? 'mac-segmented-btn-active font-bold' : 'text-zinc-600 hover:text-black'
                }`}
              >
                ¿Por Qué?
              </button>
              <button
                type="button"
                onClick={() => setDiscoveryFilter('entregables')}
                className={`px-3 py-1 rounded-xs transition-all cursor-pointer focus-visible:outline-none ${
                  discoveryFilter === 'entregables' ? 'mac-segmented-btn-active font-bold' : 'text-zinc-600 hover:text-black'
                }`}
              >
                Entregables Clave
              </button>
            </div>
          </div>

          {/* Content Body */}
          <div className="p-6 sm:p-8 space-y-8">
            
            {(discoveryFilter === 'todos' || discoveryFilter === 'por-que') && (
              <>
                {/* Core Thesis & Problem Statement */}
                <div className="space-y-4">
                  <p className="text-sm sm:text-base text-zinc-700 leading-relaxed font-light">
                    <strong className="font-semibold text-zinc-900">
                      A lo largo de mi trayectoria, he observado una confusión recurrente sobre el propósito del Product Discovery.
                    </strong>{' '}
                    En su esencia, el Discovery busca{' '}
                    <span className="text-[#0060d4] font-medium bg-[#eef5ff] px-1.5 py-0.5 rounded border border-[#d0e2ff]">
                      reducir la incertidumbre: ¿qué estamos intentando descubrir?
                    </span>
                  </p>

                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                    Su aplicación es versátil: podemos identificar oportunidades de optimización en productos existentes para evitar errores del pasado, o diagnosticar ineficiencias en modelos de atención complejos. Ya sea transformando un servicio bancario o resolviendo fricciones en la postventa de una fintech, el Discovery es la herramienta infinita para garantizar que construimos soluciones que realmente resuelven problemas.
                  </p>
                </div>

                {/* The Golden Rule of Definition (Design Thinking) */}
                <div className="p-5 sm:p-6 rounded-xl bg-[#f8fafc] border-l-4 border-l-[#007aff] border border-[#dce3ec] space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#007aff] uppercase tracking-wider">
                    <Target className="w-3.5 h-3.5 text-[#007aff]" aria-hidden="true" />
                    <span>La Regla de Oro: La Precisión de la Definición</span>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-800 leading-relaxed font-light">
                    {PRODUCT_DISCOVERY_MANIFESTO.definitionLaw}
                  </p>

                  <blockquote className="p-3.5 rounded-lg bg-white border border-[#e2e5eb] text-xs sm:text-sm text-zinc-900 italic font-medium">
                    «{PRODUCT_DISCOVERY_MANIFESTO.definitionQuote}»
                  </blockquote>
                </div>

                {/* Why Discovery Matters (3 Cards) */}
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 border-b border-[#e5e7eb] gap-1">
                    <h3 className="text-sm font-bold font-sans uppercase tracking-wider text-zinc-900 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#007aff]" aria-hidden="true" />
                      <span>¿Por qué es Crítico el Proceso de Discovery?</span>
                    </h3>
                    <span className="text-[11px] font-mono text-zinc-500">Fundamentos Financieros & Estratégicos</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {PRODUCT_DISCOVERY_MANIFESTO.whyItMatters.map((item) => {
                      const IconComp = whyIcons[item.id] || Compass;
                      return (
                        <div
                          key={item.id}
                          className="p-5 rounded-xl bg-white border border-[#d8dde4] shadow-2xs hover:border-[#007aff] transition-all flex flex-col justify-between"
                        >
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-mono font-bold text-[#007aff] uppercase tracking-wider bg-[#eef5ff] px-2 py-0.5 rounded border border-[#d0e2ff]">
                                {item.badge}
                              </span>
                              <div className="w-6 h-6 rounded-md bg-[#f4f6fa] text-[#007aff] flex items-center justify-center">
                                <IconComp className="w-3.5 h-3.5" aria-hidden="true" />
                              </div>
                            </div>

                            <h4 className="text-base font-bold font-sans text-zinc-900">
                              {item.title}
                            </h4>

                            <p className="text-xs text-zinc-600 leading-relaxed font-light">
                              {item.description}
                            </p>
                          </div>

                          <div className="mt-4 pt-3 border-t border-[#f0f2f5] text-[11px] text-zinc-500 font-mono">
                            {item.highlight}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Abraham Lincoln Analogy */}
                <div className="p-6 rounded-xl bg-gradient-to-r from-[#fbfbfc] via-[#f7f8fa] to-[#eef4ff] border border-[#cbd0d8] relative overflow-hidden">
                  <Quote className="absolute right-4 bottom-4 w-24 h-24 text-zinc-200/40 pointer-events-none stroke-1" aria-hidden="true" />
                  
                  <div className="relative space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-zinc-700 uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5 text-[#007aff]" aria-hidden="true" />
                      <span>Analogía de la Eficiencia: Afilando el Hacha</span>
                    </div>

                    <p className="text-sm sm:text-base text-zinc-900 font-serif italic leading-relaxed">
                      «{PRODUCT_DISCOVERY_MANIFESTO.lincolnAnalogy.quote}»
                    </p>

                    <div className="text-xs font-mono text-[#0060d4] font-semibold">
                      — {PRODUCT_DISCOVERY_MANIFESTO.lincolnAnalogy.author}
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed font-light pt-2 border-t border-[#d8dde4]">
                      {PRODUCT_DISCOVERY_MANIFESTO.lincolnAnalogy.reflection}
                    </p>
                  </div>
                </div>
              </>
            )}

            {(discoveryFilter === 'todos' || discoveryFilter === 'entregables') && (
              <div className="space-y-4 pt-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 border-b border-[#e5e7eb] gap-1">
                  <h3 className="text-sm font-bold font-sans uppercase tracking-wider text-zinc-900 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#007aff]" aria-hidden="true" />
                    <span>Entregables Clave de esta Etapa</span>
                  </h3>
                  <span className="text-[11px] font-mono text-zinc-500">Artefactos de Diagnóstico & Estrategia</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PRODUCT_DISCOVERY_MANIFESTO.deliverables.map((deliverable) => {
                    const IconComp = deliverableIcons[deliverable.id] || Compass;
                    return (
                      <div
                        key={deliverable.id}
                        className="p-5 rounded-xl bg-white border border-[#d8dde4] shadow-2xs hover:border-[#007aff] transition-all flex flex-col justify-between"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-bold text-[#007aff] uppercase tracking-wider bg-[#eef5ff] px-2 py-0.5 rounded border border-[#d0e2ff]">
                              {deliverable.tag}
                            </span>
                            <div className="w-6 h-6 rounded-md bg-[#f4f6fa] text-[#007aff] flex items-center justify-center">
                              <IconComp className="w-3.5 h-3.5" aria-hidden="true" />
                            </div>
                          </div>

                          <div>
                            <h4 className="text-base font-bold font-sans text-zinc-900">
                              {deliverable.name}
                            </h4>
                            <span className="text-[11px] font-sans text-zinc-500 font-medium block">
                              {deliverable.role}
                            </span>
                          </div>

                          <p className="text-xs text-zinc-600 leading-relaxed font-light">
                            {deliverable.description}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-[#f0f2f5] text-[11px] text-zinc-700 font-sans">
                          <strong className="text-zinc-900 font-semibold block text-[10px] uppercase font-mono mb-0.5">
                            Valor Estratégico:
                          </strong>
                          <span className="leading-tight block text-zinc-600">
                            {deliverable.strategicValue}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>

        </div>
      )}

      {/* 4. 4 Challenges Grid */}
      <div className="rounded-xl bg-gradient-to-b from-[#fdfdfd] to-[#f4f5f8] border border-[#cbd0d8] p-5 sm:p-6 shadow-xs mb-8">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#d8dde4] text-xs font-sans">
          <span className="font-bold text-zinc-800 uppercase tracking-wider text-[11px] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#007aff]" aria-hidden="true" />
            <span>Modalidades de Acompañamiento Estratégico</span>
          </span>
          <span className="text-zinc-500 font-mono text-[11px]">[ 4 Desafíos ]</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {challenges.map((c) => (
            <div 
              key={c.num} 
              className="p-3.5 rounded-lg bg-white border border-[#e2e5eb] shadow-2xs hover:border-[#007aff]/50 transition-colors"
            >
              <div className="text-[10px] font-mono text-[#007aff] uppercase tracking-wider mb-1 font-bold">
                Desafío {c.num}
              </div>
              <h3 className="text-sm font-bold font-sans text-zinc-900 mb-1">
                {c.title}
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed font-light">
                {c.summary}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Action Strip (Flat Button) */}
      <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-b from-white to-[#eceff4] border border-[#cbd0d8] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-xs text-zinc-700 font-medium">
          ¿Tienes un servicio o producto que requiera diagnóstico, discovery o alineación con Focal Point?
        </div>
        <button
          type="button"
          onClick={() => onSelectSection('contacto')}
          className="aqua-btn-blue px-5 py-2 rounded-md text-xs font-sans font-bold flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none transition-transform active:scale-95 whitespace-nowrap"
        >
          <span>Coordinar Diagnóstico</span>
          <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
        </button>
      </div>

    </section>
  );
};
