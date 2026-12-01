import React, { useState } from 'react';
import { LEAN_INCEPTION_MANIFESTO } from '../data/portfolioData';
import { 
  Users, 
  Cpu, 
  Briefcase, 
  Layers, 
  Compass, 
  GitBranch, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  FileCheck2, 
  ArrowRight,
  ShieldAlert,
  Gauge,
  Workflow
} from 'lucide-react';

export const LeanInceptionVisual: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'triada' | 'secuenciador' | 'canvas'>('triada');
  const [selectedTriadIndex, setSelectedTriadIndex] = useState<number>(2); // Default to Experiencia (UX / Service Design)
  const [selectedWaveIndex, setSelectedWaveIndex] = useState<number>(0);

  const triad = LEAN_INCEPTION_MANIFESTO.preWorkPrinciple.triad;
  const selectedTriad = triad[selectedTriadIndex] || triad[2];

  const triadIcons = [Briefcase, Cpu, Users];

  const waves = [
    {
      waveNumber: 'Ola 1 · MVP Crítico',
      tagline: 'Lanzamiento Inicial & Validación de Hipótesis Principal',
      status: 'Prioridad Inmediata',
      features: [
        { name: 'Flujo esencial de alta urgencia sin bifurcaciones', tag: 'Core Flow', effort: 'Bajo', value: 'Máximo' },
        { name: 'Autenticación simplificada & perfil base', tag: 'Acceso', effort: 'Medio', value: 'Alto' },
        { name: 'Integración básica con API transaccional existente', tag: 'Backend', effort: 'Medio', value: 'Crítico' }
      ],
      objective: 'Validar la propuesta de valor con usuarios reales en el menor tiempo posible sin sobrediseñar.',
      uncertaintyStatus: 'Baja incertidumbre; definiciones técnicas y de diseño ya cerradas en el pre-work.'
    },
    {
      waveNumber: 'Ola 2 · Incremento de Retención',
      tagline: 'Maduración de Reglas de Negocio Complejas',
      status: 'Siguiente Iteración',
      features: [
        { name: 'Motor de notificaciones push personalizadas', tag: 'Engagement', effort: 'Medio', value: 'Alto' },
        { name: 'Reglas de scoring dinámico y preaprobación', tag: 'Negocio', effort: 'Alto', value: 'Estratégico' },
        { name: 'Autoservicio de consultas frecuentes en backstage', tag: 'Operación', effort: 'Medio', value: 'Medio' }
      ],
      objective: 'Ampliar la profundidad del servicio una vez comprobada la adopción de la Ola 1.',
      uncertaintyStatus: 'Incertidumbre media; prototipos y reglas de negocio maduradas durante el sprint de la Ola 1.'
    },
    {
      waveNumber: 'Ola 3 · Escala & Optimización',
      tagline: 'Automatización Avanzada & Ecosistema',
      status: 'Roadmap Futuro',
      features: [
        { name: 'Sincronización multidivisa y conciliación batch', tag: 'Finanzas', effort: 'Alto', value: 'Escala' },
        { name: 'Recomendaciones predictivas asistidas por IA', tag: 'AI Engine', effort: 'Alto', value: 'Diferencial' },
        { name: 'Dashboard ejecutivo de autoservicio para B2B', tag: 'Analytics', effort: 'Medio', value: 'Fidelización' }
      ],
      objective: 'Consolidar la ventaja competitiva con capacidades complejas y automatizadas.',
      uncertaintyStatus: 'Se define con datos empíricos de uso y comportamiento real del MVP en producción.'
    }
  ];

  return (
    <div className="rounded-xl border border-[#cbd0d8] bg-white overflow-hidden shadow-2xs">
      
      {/* 1. Header Toolbar */}
      <div className="px-4 py-3 bg-[#f5f6f8] border-b border-[#cbd0d8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
          </div>
          <span className="h-3 w-px bg-zinc-300 mx-1" />
          <span className="text-xs font-mono font-bold text-zinc-800 uppercase tracking-wider flex items-center gap-1.5">
            <Workflow className="w-3.5 h-3.5 text-[#007aff]" />
            Simulador de Dinámica Lean Inception
          </span>
        </div>

        {/* View Switcher Tabs (Flat) */}
        <div className="flex items-center mac-segmented-group rounded-md p-0.5 text-xs font-sans">
          <button
            type="button"
            onClick={() => setActiveTab('triada')}
            className={`px-3 py-1 rounded-xs transition-all cursor-pointer flex items-center gap-1.5 focus-visible:outline-none ${
              activeTab === 'triada' ? 'mac-segmented-btn-active font-bold' : 'text-zinc-600 hover:text-black'
            }`}
          >
            <Users className="w-3 h-3" />
            <span>Tríada & Pre-work</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('secuenciador')}
            className={`px-3 py-1 rounded-xs transition-all cursor-pointer flex items-center gap-1.5 focus-visible:outline-none ${
              activeTab === 'secuenciador' ? 'mac-segmented-btn-active font-bold' : 'text-zinc-600 hover:text-black'
            }`}
          >
            <GitBranch className="w-3 h-3" />
            <span>El Secuenciador</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('canvas')}
            className={`px-3 py-1 rounded-xs transition-all cursor-pointer flex items-center gap-1.5 focus-visible:outline-none ${
              activeTab === 'canvas' ? 'mac-segmented-btn-active font-bold' : 'text-zinc-600 hover:text-black'
            }`}
          >
            <FileCheck2 className="w-3 h-3" />
            <span>Canvas MVP</span>
          </button>
        </div>
      </div>

      {/* 2. Interactive Body depending on tab */}
      <div className="p-5 sm:p-7">
        
        {/* TAB 1: TRÍADA & PRE-WORK */}
        {activeTab === 'triada' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-lg bg-[#f0f7ff] border border-[#bcd7ff]">
              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold text-[#0060d4] uppercase tracking-wider block">
                  Regla de Oro del Alineamiento Humano
                </span>
                <p className="text-xs sm:text-sm text-zinc-800 font-sans leading-relaxed">
                  "El pre work desde el lado de experiencia podría ser un <strong className="text-[#0060d4] font-semibold">Product Discovery</strong>."
                </p>
              </div>
              <div className="text-[11px] font-sans font-medium text-zinc-600 bg-white px-3 py-1.5 rounded-md border border-[#cbe1ff] shrink-0">
                Responsabilidad Previa = Inclusión Real
              </div>
            </div>

            {/* Triad 3 Pillars Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {triad.map((area, idx) => {
                const IconComp = triadIcons[idx] || Users;
                const isSelected = selectedTriadIndex === idx;

                return (
                  <button
                    key={area.name}
                    type="button"
                    onClick={() => setSelectedTriadIndex(idx)}
                    className={`text-left p-4 rounded-xl border transition-all cursor-pointer relative flex flex-col justify-between ${
                      isSelected
                        ? 'bg-white border-[#007aff] shadow-sm ring-2 ring-[#007aff]/20'
                        : 'bg-[#fafbfc] border-[#d8dde4] hover:bg-white hover:border-zinc-400'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span 
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-white"
                          style={{ backgroundColor: area.badgeColor }}
                        >
                          <IconComp className="w-4 h-4" />
                        </span>
                        {isSelected && (
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#e8f2ff] text-[#007aff] border border-[#b8d7ff]">
                            Seleccionado
                          </span>
                        )}
                      </div>
                      
                      <h4 className="text-sm font-bold font-sans text-zinc-900 mb-1">
                        {area.name}
                      </h4>
                      <p className="text-[11px] text-zinc-600 line-clamp-2">
                        {area.role}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#eaedf2] flex items-center justify-between text-[11px] font-mono">
                      <span className="text-zinc-500">Insumos Pre-work</span>
                      <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'translate-x-1 text-[#007aff]' : 'text-zinc-400'}`} />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Detail Pane for selected triad pillar */}
            <div className="p-5 rounded-xl bg-white border border-[#d8dde4] shadow-2xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#eaedf2] gap-2">
                <div className="flex items-center gap-2">
                  <span 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: selectedTriad.badgeColor }}
                  />
                  <h4 className="text-sm font-bold font-sans text-zinc-900">
                    Detalle de Pre-work & Responsabilidad: {selectedTriad.name}
                  </h4>
                </div>
                <span className="text-[11px] font-mono text-zinc-500">
                  Alineamiento antes del Día 1
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                <div className="p-3.5 rounded-lg bg-[#f9fafb] border border-[#e5e7eb] space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-zinc-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Insumos Obligatorios para la Mesa:</span>
                  </div>
                  <p className="text-zinc-600 leading-relaxed pl-5">
                    {selectedTriad.preWorkRequirement}
                  </p>
                </div>

                <div className="p-3.5 rounded-lg bg-[#fff9f9] border border-[#fed7d7] space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-red-800">
                    <ShieldAlert className="w-3.5 h-3.5 text-red-600" />
                    <span>Peligro a Evitar (Sesgo o Suposición):</span>
                  </div>
                  <p className="text-zinc-600 leading-relaxed pl-5">
                    {selectedTriad.pitfallToAvoid}
                  </p>
                </div>
              </div>

              <div className="text-[11px] font-sans text-zinc-500 bg-[#fbfbfc] p-3 rounded-md border border-[#eee]">
                <strong>Rol de Facilitación:</strong> Asegurar que cada disciplina participe desde su rigor profesional, equilibrando la conversación para que ninguna voz opaque a las demás y las decisiones reflejen viabilidad técnica, valor de usuario y tracción de negocio.
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: EL SECUENCIADOR */}
        {activeTab === 'secuenciador' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="p-4 rounded-lg bg-[#fcfcfd] border border-[#d8dde4] space-y-2">
              <div className="flex items-center gap-2">
                <GitBranch className="w-4 h-4 text-[#007aff]" />
                <h4 className="text-xs sm:text-sm font-bold font-sans text-zinc-900">
                  {LEAN_INCEPTION_MANIFESTO.sequencerDeepDive.title}
                </h4>
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed">
                {LEAN_INCEPTION_MANIFESTO.sequencerDeepDive.description}
              </p>
            </div>

            {/* Sequencer Waves Selection */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {waves.map((w, idx) => {
                const isSelected = selectedWaveIndex === idx;
                return (
                  <button
                    key={w.waveNumber}
                    type="button"
                    onClick={() => setSelectedWaveIndex(idx)}
                    className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-white border-[#007aff] shadow-sm ring-2 ring-[#007aff]/20'
                        : 'bg-[#fafbfc] border-[#d8dde4] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#eef3f9] text-[#0060d4]">
                        {w.status}
                      </span>
                      <span className="text-[11px] font-mono text-zinc-400">
                        {w.features.length} Features
                      </span>
                    </div>

                    <h5 className="text-xs font-bold font-sans text-zinc-900 mb-1">
                      {w.waveNumber}
                    </h5>
                    <p className="text-[11px] text-zinc-500 line-clamp-2">
                      {w.tagline}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Selected Wave Visual Board */}
            <div className="p-5 rounded-xl bg-white border border-[#d8dde4] shadow-2xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#eaedf2] gap-2">
                <div>
                  <h4 className="text-sm font-bold font-sans text-zinc-900 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#007aff]" />
                    {waves[selectedWaveIndex].waveNumber} — Features Acordadas
                  </h4>
                  <p className="text-xs text-zinc-500 font-sans mt-0.5">
                    {waves[selectedWaveIndex].objective}
                  </p>
                </div>
                <div className="text-[11px] font-mono px-2.5 py-1 rounded bg-[#f3f4f6] text-zinc-700 shrink-0">
                  {waves[selectedWaveIndex].status}
                </div>
              </div>

              {/* Feature Cards in Wave */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {waves[selectedWaveIndex].features.map((feat) => (
                  <div key={feat.name} className="p-3.5 rounded-lg bg-[#f8f9fa] border border-[#e2e5eb] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-white border border-[#d2d6dc] text-zinc-700">
                        {feat.tag}
                      </span>
                      <span className="text-[10px] font-sans font-medium text-[#0060d4]">
                        Valor: {feat.value}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-zinc-800 leading-snug">
                      {feat.name}
                    </p>
                    <div className="text-[10px] font-mono text-zinc-400">
                      Esfuerzo: {feat.effort}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-lg bg-[#eff6ff] border border-[#bfdbfe] text-xs font-sans text-zinc-700 flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#007aff] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-zinc-900">Manejo de Incertidumbre en esta Ola: </strong>
                  <span>{waves[selectedWaveIndex].uncertaintyStatus}</span>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: CANVAS MVP */}
        {activeTab === 'canvas' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="p-4 rounded-lg bg-[#fcfcfd] border border-[#d8dde4] space-y-2">
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-[#007aff]" />
                <h4 className="text-xs sm:text-sm font-bold font-sans text-zinc-900">
                  {LEAN_INCEPTION_MANIFESTO.mvpCanvasDeepDive.title}
                </h4>
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed">
                {LEAN_INCEPTION_MANIFESTO.mvpCanvasDeepDive.description}
              </p>
            </div>

            {/* Canvas 7 Elements Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {LEAN_INCEPTION_MANIFESTO.mvpCanvasDeepDive.elements.map((elem, idx) => (
                <div 
                  key={elem}
                  className="p-3.5 rounded-lg bg-white border border-[#d8dde4] shadow-2xs hover:border-[#007aff] transition-all flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono font-bold text-[#007aff] block">
                      BLOQUE 0{idx + 1}
                    </span>
                    <h5 className="text-xs font-bold font-sans text-zinc-900">
                      {elem.split('(')[0].trim()}
                    </h5>
                    {elem.includes('(') && (
                      <p className="text-[11px] text-zinc-500 font-sans">
                        {elem.substring(elem.indexOf('('))}
                      </p>
                    )}
                  </div>
                  <div className="mt-3 pt-2 border-t border-[#f0f2f5] text-[10px] font-mono text-zinc-400 flex items-center justify-between">
                    <span>Acuerdo Firme</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                </div>
              ))}

              {/* 8th block: Resultado consolidado */}
              <div className="p-3.5 rounded-lg bg-[#f0f7ff] border border-[#b8d7ff] flex flex-col justify-between">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono font-bold text-[#0060d4] block">
                    CIERRE
                  </span>
                  <h5 className="text-xs font-bold font-sans text-zinc-900">
                    Cronograma & Métricas
                  </h5>
                  <p className="text-[11px] text-zinc-600 font-sans">
                    Fechas comprometidas para el primer release y definición de los KPIs que validarán la hipótesis.
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-[#d0e5ff] text-[10px] font-mono text-[#0060d4] font-semibold">
                  Aprobación Tríada 100%
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* 3. Footer Bar with Three Core Objectives */}
      <div className="px-5 py-3.5 bg-[#f5f6f8] border-t border-[#cbd0d8] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-sans">
        <div className="flex items-center gap-3">
          <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 font-bold">
            3 Objetivos Clave:
          </span>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-white border border-[#d2d6dc] text-[11px] font-bold text-zinc-800">
              1. Visión
            </span>
            <span className="px-2 py-0.5 rounded bg-white border border-[#d2d6dc] text-[11px] font-bold text-zinc-800">
              2. Priorización
            </span>
            <span className="px-2 py-0.5 rounded bg-white border border-[#d2d6dc] text-[11px] font-bold text-zinc-800">
              3. Visibilidad
            </span>
          </div>
        </div>

        <div className="text-[11px] font-sans text-zinc-500">
          Alineamiento metodológico & humano garantizado
        </div>
      </div>

    </div>
  );
};
