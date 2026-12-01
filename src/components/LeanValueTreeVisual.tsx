import React, { useState } from 'react';
import { STRATEGY_MANIFESTO } from '../data/portfolioData';
import { ArrowDown, Check, Info, Sparkles, Target, Compass, Layers, Users, Zap, ExternalLink } from 'lucide-react';

export const LeanValueTreeVisual: React.FC = () => {
  const [selectedLevelId, setSelectedLevelId] = useState<string>('mision');

  const selectedLevel = STRATEGY_MANIFESTO.levels.find(l => l.id === selectedLevelId) || STRATEGY_MANIFESTO.levels[0];

  const levelsConfig = [
    {
      id: 'mision',
      title: 'MISIÓN AMBICIOSA',
      question: '¿Cuál es nuestro destino como organización?',
      nodes: ['Misión Ambiciosa'],
      colorClass: 'bg-[#ff4d88] text-white border-[#e03b75]',
      badgeColor: 'bg-pink-100 text-pink-800 border-pink-200',
      icon: Target,
    },
    {
      id: 'objetivos',
      title: 'OBJETIVOS ESTRATÉGICOS',
      question: '¿Qué necesita lograr la organización para llegar allí?',
      nodes: ['Objetivo Estratégico A', 'Objetivo Estratégico B', 'Objetivo Estratégico C'],
      colorClass: 'bg-[#00cec9] text-zinc-950 font-bold border-[#00b2ad]',
      badgeColor: 'bg-teal-100 text-teal-800 border-teal-200',
      icon: Compass,
    },
    {
      id: 'apuestas',
      title: 'APUESTAS ESTRATÉGICAS',
      question: '¿A qué estrategias estamos apostando para lograr el objetivo?',
      nodes: ['Apuesta Estratégica 1', 'Apuesta Estratégica 2'],
      colorClass: 'bg-[#ff9f43] text-zinc-950 font-bold border-[#e8892e]',
      badgeColor: 'bg-orange-100 text-orange-800 border-orange-200',
      icon: Zap,
    },
    {
      id: 'promesas',
      title: 'PROMESAS DE VALOR',
      question: '¿Qué valor estamos ofreciendo a los clientes para ayudarnos a hacer eso?',
      nodes: ['Promesa de Valor A', 'Promesa de Valor B'],
      colorClass: 'bg-[#636e72] text-white border-[#4d5659]',
      badgeColor: 'bg-zinc-100 text-zinc-800 border-zinc-200',
      icon: Layers,
    },
    {
      id: 'pod',
      title: 'POD (CÉLULA & INVERSIÓN)',
      question: '¿Cuánto estamos invirtiendo?',
      nodes: ['POD Ágil'],
      colorClass: 'bg-[#dfe6e9] text-zinc-900 border-[#b2bec3] font-bold',
      badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
      icon: Users,
    },
  ];

  return (
    <div className="rounded-xl border border-[#cbd0d8] bg-white overflow-hidden shadow-2xs">
      
      {/* Visual Titlebar */}
      <div className="p-4 bg-gradient-to-b from-[#fafbfd] to-[#f2f4f7] border-b border-[#d8dde4] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-sans">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff9f43]" aria-hidden="true" />
          <span className="font-bold text-zinc-900 uppercase tracking-wider text-[11px] font-mono">
            Diagrama Interactivo: Lean Value Tree (LVT)
          </span>
        </div>

        <a
          href="https://www.thoughtworks.com/insights/blog/lean-value-tree"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#0060d4] hover:underline flex items-center gap-1 font-semibold text-[11px]"
        >
          <span>Leer más sobre LVT (Thoughtworks)</span>
          <ExternalLink className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
        </a>
      </div>

      <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Visual Tree Diagram reproducing the uploaded infographic */}
        <div className="lg:col-span-7 bg-[#fafbfc] rounded-xl border border-[#e2e5eb] p-4 sm:p-6 space-y-4 select-none">
          
          <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider pb-2 border-b border-[#e8ecf2] flex items-center justify-between">
            <span>Estructura Jerárquica de Valor</span>
            <span className="text-zinc-400">Clic en un nivel para explorar</span>
          </div>

          {/* Level 1: Misión Ambiciosa */}
          <div className="space-y-2">
            <div className="grid grid-cols-12 gap-3 items-center">
              <div className="col-span-5 bg-white border border-[#d2d8e2] rounded-xl p-2.5 shadow-2xs text-[11px] font-sans font-medium text-zinc-700 leading-snug">
                ¿Cuál es nuestro destino como organización?
              </div>
              <div className="col-span-7 flex justify-center">
                <button
                  type="button"
                  onClick={() => setSelectedLevelId('mision')}
                  className={`w-full py-2.5 px-3 rounded-xl border text-center font-bold font-sans text-xs tracking-wide uppercase transition-all cursor-pointer focus-visible:outline-none ${
                    selectedLevelId === 'mision' ? 'ring-2 ring-offset-2 ring-[#ff4d88] scale-[1.02]' : 'opacity-95 hover:opacity-100'
                  } bg-[#ff4d88] text-white border-[#e03b75] shadow-xs`}
                >
                  Misión Ambiciosa
                </button>
              </div>
            </div>

            {/* Tree Branch Connector 1 -> 2 */}
            <div className="flex justify-end pr-14 text-zinc-400">
              <ArrowDown className="w-4 h-4 text-zinc-400" />
            </div>
          </div>

          {/* Level 2: Objetivos Estratégicos */}
          <div className="space-y-2">
            <div className="grid grid-cols-12 gap-3 items-center">
              <div className="col-span-5 bg-white border border-[#d2d8e2] rounded-xl p-2.5 shadow-2xs text-[11px] font-sans font-medium text-zinc-700 leading-snug">
                ¿Qué necesita lograr la organización para llegar allí?
              </div>
              <div className="col-span-7 grid grid-cols-3 gap-1.5">
                {[1, 2, 3].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setSelectedLevelId('objetivos')}
                    className={`py-2 px-1 rounded-lg border text-center font-bold font-sans text-[10px] sm:text-[11px] leading-tight transition-all cursor-pointer focus-visible:outline-none ${
                      selectedLevelId === 'objetivos' ? 'ring-2 ring-offset-1 ring-[#00cec9] scale-[1.02]' : 'opacity-95 hover:opacity-100'
                    } bg-[#00cec9] text-zinc-950 border-[#00b2ad] shadow-2xs`}
                  >
                    Objetivo Estratégico
                  </button>
                ))}
              </div>
            </div>

            {/* Tree Branch Connector 2 -> 3 */}
            <div className="flex justify-end pr-14 text-zinc-400">
              <ArrowDown className="w-4 h-4 text-zinc-400" />
            </div>
          </div>

          {/* Level 3: Apuestas Estratégicas */}
          <div className="space-y-2">
            <div className="grid grid-cols-12 gap-3 items-center">
              <div className="col-span-5 bg-white border border-[#d2d8e2] rounded-xl p-2.5 shadow-2xs text-[11px] font-sans font-medium text-zinc-700 leading-snug">
                ¿A qué estrategias estamos apostando para lograr el objetivo?
              </div>
              <div className="col-span-7 grid grid-cols-2 gap-2">
                {[1, 2].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setSelectedLevelId('apuestas')}
                    className={`py-2.5 px-2 rounded-xl border text-center font-bold font-sans text-[11px] leading-tight transition-all cursor-pointer focus-visible:outline-none ${
                      selectedLevelId === 'apuestas' ? 'ring-2 ring-offset-1 ring-[#ff9f43] scale-[1.02]' : 'opacity-95 hover:opacity-100'
                    } bg-[#ff9f43] text-zinc-950 border-[#e8892e] shadow-2xs`}
                  >
                    Apuesta Estratégica
                  </button>
                ))}
              </div>
            </div>

            {/* Tree Branch Connector 3 -> 4 */}
            <div className="flex justify-end pr-14 text-zinc-400">
              <ArrowDown className="w-4 h-4 text-zinc-400" />
            </div>
          </div>

          {/* Level 4: Promesas de Valor */}
          <div className="space-y-2">
            <div className="grid grid-cols-12 gap-3 items-center">
              <div className="col-span-5 bg-white border border-[#d2d8e2] rounded-xl p-2.5 shadow-2xs text-[11px] font-sans font-medium text-zinc-700 leading-snug">
                ¿Qué valor estamos ofreciendo a los clientes para ayudarnos a hacer eso?
              </div>
              <div className="col-span-7 grid grid-cols-2 gap-2">
                {[1, 2].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setSelectedLevelId('promesas')}
                    className={`py-2.5 px-2 rounded-xl border text-center font-bold font-sans text-[11px] leading-tight transition-all cursor-pointer focus-visible:outline-none ${
                      selectedLevelId === 'promesas' ? 'ring-2 ring-offset-1 ring-zinc-700 scale-[1.02]' : 'opacity-95 hover:opacity-100'
                    } bg-[#636e72] text-white border-[#4d5659] shadow-2xs`}
                  >
                    Promesa de Valor
                  </button>
                ))}
              </div>
            </div>

            {/* Tree Branch Connector 4 -> 5 */}
            <div className="flex justify-end pr-14 text-zinc-400">
              <ArrowDown className="w-4 h-4 text-zinc-400" />
            </div>
          </div>

          {/* Level 5: POD */}
          <div>
            <div className="grid grid-cols-12 gap-3 items-center">
              <div className="col-span-5 bg-white border border-[#d2d8e2] rounded-xl p-2.5 shadow-2xs text-[11px] font-sans font-medium text-zinc-700 leading-snug">
                ¿Cuánto estamos invirtiendo?
              </div>
              <div className="col-span-7 flex justify-center">
                <button
                  type="button"
                  onClick={() => setSelectedLevelId('pod')}
                  className={`w-36 py-2 px-3 rounded-full border text-center font-bold font-mono text-xs uppercase transition-all cursor-pointer focus-visible:outline-none ${
                    selectedLevelId === 'pod' ? 'ring-2 ring-offset-1 ring-blue-500 scale-[1.02]' : 'opacity-95 hover:opacity-100'
                  } bg-[#dfe6e9] text-zinc-900 border-[#b2bec3] shadow-xs`}
                >
                  POD
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Detailed Level Inspector */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-xl border border-[#cbd0d8] bg-white shadow-xs space-y-4">
            
            <div className="space-y-1 pb-3 border-b border-[#e2e5eb]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#007aff] uppercase tracking-wider font-bold">
                  Nivel 0{selectedLevel.levelNumber} del LVT
                </span>
                <span 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: selectedLevel.themeColor }}
                  aria-hidden="true" 
                />
              </div>

              <h3 className="text-lg font-bold font-sans text-zinc-900">
                {selectedLevel.name}
              </h3>
            </div>

            {/* Guiding Question */}
            <div className="p-3 bg-[#f8fafc] rounded-lg border border-[#e2e8f0]">
              <span className="text-[10px] font-mono uppercase text-zinc-500 block font-semibold mb-0.5">
                Pregunta Guía:
              </span>
              <p className="text-xs font-semibold text-zinc-900">
                “{selectedLevel.question}”
              </p>
            </div>

            {/* Description */}
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase text-zinc-500 block font-semibold">
                Definición Estratégica:
              </span>
              <p className="text-xs text-zinc-700 leading-relaxed font-light">
                {selectedLevel.description}
              </p>
            </div>

            {/* Service Design Role */}
            <div className="space-y-1 p-3 rounded-lg bg-[#eef5ff] border border-[#d0e2ff]">
              <span className="text-[10px] font-mono uppercase text-[#0060d4] block font-bold">
                Rol del Service Designer (Mitsoto):
              </span>
              <p className="text-xs text-zinc-800 leading-relaxed">
                {selectedLevel.serviceDesignRole}
              </p>
            </div>

            {/* Practical Examples */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] font-mono uppercase text-zinc-500 block font-semibold">
                Ejemplos Aplicados:
              </span>
              <ul className="space-y-1 text-xs text-zinc-600 font-sans">
                {selectedLevel.examples.map((ex, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-[#007aff] font-bold mt-0.5" aria-hidden="true">✓</span>
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          <div className="p-3 bg-[#fafbfc] rounded-lg border border-[#e2e5eb] text-[11px] text-zinc-600 font-sans leading-relaxed">
            <strong className="text-zinc-900 font-semibold block mb-0.5">Conexión con el Modelo AS-IS:</strong>
            Al levantar el diagnóstico en terreno, cada ineficiencia detectada se traduce en una <em>Apuesta Estratégica</em> vinculada a una <em>Promesa de Valor</em> medible.
          </div>
        </div>

      </div>

    </div>
  );
};
