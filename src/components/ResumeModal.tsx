import React, { useEffect, useState, useRef } from 'react';
import { PERSONAL_INFO, EXPERIENCE_TIMELINE, SKILL_GROUPS, SERVICE_CHALLENGES, DIAGNOSTIC_METHODOLOGY, PRODUCT_DISCOVERY_MANIFESTO, STRATEGY_MANIFESTO, LEAN_INCEPTION_MANIFESTO } from '../data/portfolioData';
import { Printer, Copy, Check, X, FileText } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      setTimeout(() => closeBtnRef.current?.focus(), 50);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyMarkdown = () => {
    const md = `# ${PERSONAL_INFO.legalName} (${PERSONAL_INFO.name})
${PERSONAL_INFO.title}
Sitio Web: ${PERSONAL_INFO.website} | Email: ${PERSONAL_INFO.email} | Ubicación: ${PERSONAL_INFO.location}

## Presentación de Servicios
"${PERSONAL_INFO.pitch}"

## Manifiesto de Product Discovery & Reducción de Incertidumbre
${PRODUCT_DISCOVERY_MANIFESTO.coreEssence}

**La Regla de Oro en Definición:**
"${PRODUCT_DISCOVERY_MANIFESTO.definitionLaw}"
"${PRODUCT_DISCOVERY_MANIFESTO.definitionQuote}"

**¿Por qué es Crítico el Proceso de Discovery?**
${PRODUCT_DISCOVERY_MANIFESTO.whyItMatters.map(w => `- **${w.title}:** ${w.description}`).join('\n')}

**Analogía de Eficiencia (Afilando el Hacha):**
«${PRODUCT_DISCOVERY_MANIFESTO.lincolnAnalogy.quote}» — ${PRODUCT_DISCOVERY_MANIFESTO.lincolnAnalogy.author}
${PRODUCT_DISCOVERY_MANIFESTO.lincolnAnalogy.reflection}

**Entregables Tangibles de Discovery:**
${PRODUCT_DISCOVERY_MANIFESTO.deliverables.map(d => `- **${d.name}:** ${d.description} (Valor: ${d.strategicValue})`).join('\n')}

## Estrategia de Servicio & Lean Value Tree (LVT)
${STRATEGY_MANIFESTO.roleOfServiceDesigner}
"${STRATEGY_MANIFESTO.strategyDefinition}"

**Framework Lean Value Tree:**
${STRATEGY_MANIFESTO.levels.map(l => `- **Nivel ${l.levelNumber} - ${l.name}:** ${l.question} — ${l.description} (Rol: ${l.serviceDesignRole})`).join('\n')}

## Facilitación de Lean Inception & Alineamiento Estratégico
"${LEAN_INCEPTION_MANIFESTO.facilitationPhilosophy}"

**Principio del Pre-Work:**
${LEAN_INCEPTION_MANIFESTO.preWorkPrinciple.description}
*«${LEAN_INCEPTION_MANIFESTO.preWorkPrinciple.experienceQuote}»*

**3 Objetivos Clave:**
${LEAN_INCEPTION_MANIFESTO.threeCoreObjectives.map(o => `- **${o.name} (${o.badge}):** ${o.description}`).join('\n')}

**El Secuenciador & Canvas MVP:**
- ${LEAN_INCEPTION_MANIFESTO.sequencerDeepDive.description}
- ${LEAN_INCEPTION_MANIFESTO.mvpCanvasDeepDive.description}

*Enfoque Metodológico:* "${LEAN_INCEPTION_MANIFESTO.methodologyAgnosticClosing}"


## Metodología de Diagnóstico de Problemáticas Complejas
${DIAGNOSTIC_METHODOLOGY.fullNarrative}

${DIAGNOSTIC_METHODOLOGY.pillars.map(p => `- **${p.title}:** ${p.summary}`).join('\n')}

## Tipos de Desafíos en los que he participado
${SERVICE_CHALLENGES.map(c => `### ${c.title}
${c.description}
- **Impacto AI First:** ${c.aiFirstImpact}
`).join('\n')}

## Resumen Profesional
${PERSONAL_INFO.summary}

## Experiencia Profesional
${EXPERIENCE_TIMELINE.map(e => `### ${e.role} — ${e.company} (${e.period})
${e.achievements.map(a => `- ${a}`).join('\n')}
Metodologías & Herramientas: ${e.technologies.join(', ')}
`).join('\n')}

## Competencias Clave
${SKILL_GROUPS.map(g => `### ${g.title}
${g.skills.map(s => `- **${s.name}** (${s.level}): ${s.highlight}`).join('\n')}
`).join('\n')}
`;
    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/50 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
      role="presentation"
    >
      <div 
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        className="relative w-full max-w-3xl bg-white rounded-xl mac-sheet-shadow overflow-hidden max-h-[92vh] flex flex-col my-auto border border-[#b2b2b2]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar controls */}
        <div className="h-10 px-4 bg-gradient-to-b from-[#ececec] via-[#e2e2e2] to-[#d4d4d4] border-b border-[#bebebe] mac-pinstripes flex items-center justify-between shrink-0 print:hidden text-xs font-sans select-none">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <button 
                type="button"
                onClick={onClose}
                className="w-3 h-3 traffic-btn traffic-red cursor-pointer focus-visible:outline-none"
                aria-label="Cerrar modal"
              />
              <span className="w-3 h-3 traffic-btn traffic-yellow opacity-60" />
              <span className="w-3 h-3 traffic-btn traffic-green opacity-60" />
            </div>

            <div className="flex items-center gap-1.5 font-bold text-zinc-800">
              <FileText className="w-3.5 h-3.5 text-[#007aff]" aria-hidden="true" />
              <span id="resume-modal-title">Curriculum Vitae</span>
              <span className="text-zinc-400 font-normal">/</span>
              <span className="text-zinc-600 font-normal">Mitsoto Arellano</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="aqua-btn-metal px-3 py-0.5 rounded-md text-[11px] font-sans font-medium flex items-center gap-1.5 cursor-pointer focus-visible:outline-none"
              aria-label="Copiar CV en formato Markdown al portapapeles"
            >
              {copied ? <Check className="w-3 h-3 text-[#007aff]" aria-hidden="true" /> : <Copy className="w-3 h-3 text-zinc-500" aria-hidden="true" />}
              <span className="hidden sm:inline">{copied ? 'Copiado' : 'Copiar MD'}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="aqua-btn-metal px-3 py-0.5 rounded-md text-[11px] font-sans font-medium flex items-center gap-1.5 cursor-pointer focus-visible:outline-none"
              aria-label="Imprimir o guardar Curriculum Vitae como PDF"
            >
              <Printer className="w-3 h-3 text-zinc-500" aria-hidden="true" />
              <span className="hidden sm:inline">Imprimir</span>
            </button>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Cerrar modal de Curriculum Vitae"
              className="aqua-btn-metal px-3 py-0.5 rounded-md text-[11px] font-sans font-medium flex items-center gap-1 cursor-pointer focus-visible:outline-none"
            >
              <span>Cerrar</span>
              <X className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
            </button>
          </div>
        </div>

        {copied && (
          <div role="status" aria-live="polite" className="sr-only">
            Curriculum Vitae copiado al portapapeles en formato Markdown
          </div>
        )}

        {/* Printable CV Body */}
        <div className="p-8 sm:p-10 overflow-y-auto space-y-6 bg-white text-zinc-900 print:p-0 print:bg-white print:text-black font-sans">
          
          {/* Header */}
          <div className="border-b-2 border-zinc-900 pb-5">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 font-['Space_Grotesk'] tracking-tight">
                {PERSONAL_INFO.legalName}
              </h1>
              <span className="text-xs font-mono text-[#0060d4] font-bold">
                {PERSONAL_INFO.website}
              </span>
            </div>
            
            <p className="text-sm font-semibold text-zinc-800 mt-0.5">
              {PERSONAL_INFO.title}
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-600 font-mono">
              <span>Email: {PERSONAL_INFO.email}</span>
              <span>·</span>
              <span>Ubicación: Remoto Global</span>
              <span>·</span>
              <span>Disponibilidad: Inmediata</span>
            </div>

            {/* Service Pitch */}
            <div className="mt-3.5 p-3 bg-[#f6f8fb] border-l-3 border-[#007aff] text-xs text-zinc-800 leading-relaxed rounded-r-md">
              "{PERSONAL_INFO.pitch}"
            </div>
          </div>

          {/* Diagnostic Methodology Section */}
          <div>
            <h2 className="text-xs font-bold text-zinc-900 uppercase tracking-wider mb-2 font-mono border-b border-zinc-300 pb-1">
              01 / Metodología: Diagnóstico de Problemáticas Complejas
            </h2>
            <p className="text-xs text-zinc-700 leading-relaxed mb-3 font-light">
              "{DIAGNOSTIC_METHODOLOGY.fullNarrative}"
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs bg-[#f8f9fc] p-3 rounded-lg border border-[#e2e5eb]">
              {DIAGNOSTIC_METHODOLOGY.pillars.map((p) => (
                <div key={p.title} className="space-y-0.5">
                  <span className="font-bold text-zinc-900 text-[11px] block">{p.title}</span>
                  <p className="text-[11px] text-zinc-600 leading-normal">{p.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Product Discovery Manifesto Callout */}
          <div className="p-3.5 bg-[#fbfcfd] border border-[#d8dde4] rounded-lg space-y-2 text-xs">
            <div className="flex items-center justify-between font-mono">
              <span className="font-bold text-[#007aff] uppercase text-[11px]">01.1 / Propósito del Product Discovery</span>
              <span className="text-[10px] text-zinc-500">Reducción de Incertidumbre</span>
            </div>
            <p className="text-zinc-700 leading-relaxed font-light">
              "{PRODUCT_DISCOVERY_MANIFESTO.coreEssence}"
            </p>
            <div className="text-[11px] text-[#0060d4] font-medium border-t border-[#e8ecf1] pt-1.5 italic">
              «{PRODUCT_DISCOVERY_MANIFESTO.lincolnAnalogy.quote}» — {PRODUCT_DISCOVERY_MANIFESTO.lincolnAnalogy.author}
            </div>
          </div>

          {/* Strategy & Lean Value Tree Callout */}
          <div className="p-3.5 bg-[#fbfcfd] border border-[#d8dde4] rounded-lg space-y-2 text-xs">
            <div className="flex items-center justify-between font-mono">
              <span className="font-bold text-[#ff9f43] uppercase text-[11px]">01.2 / Estrategia & Lean Value Tree (LVT)</span>
              <span className="text-[10px] text-zinc-500">Alineación de Valor Real</span>
            </div>
            <p className="text-zinc-700 leading-relaxed font-light">
              "{STRATEGY_MANIFESTO.roleOfServiceDesigner}"
            </p>
            <div className="text-[11px] text-zinc-600 border-t border-[#e8ecf1] pt-1.5 font-medium">
              Framework de 5 niveles: <em>Misión Ambiciosa ➔ Objetivos Estratégicos ➔ Apuestas Estratégicas ➔ Promesas de Valor ➔ POD</em>.
            </div>
          </div>

          {/* Lean Inception & MVP Alignment Callout */}
          <div className="p-3.5 bg-[#fbfcfd] border border-[#d8dde4] rounded-lg space-y-2 text-xs">
            <div className="flex items-center justify-between font-mono">
              <span className="font-bold text-[#0984e3] uppercase text-[11px]">01.3 / Facilitación de Lean Inception & MVP</span>
              <span className="text-[10px] text-zinc-500">Convergencia Negocio-Tech-UX</span>
            </div>
            <p className="text-zinc-700 leading-relaxed font-light">
              "{LEAN_INCEPTION_MANIFESTO.facilitationPhilosophy}"
            </p>
            <div className="text-[11px] text-zinc-600 border-t border-[#e8ecf1] pt-1.5 font-medium flex items-center justify-between">
              <span>Pre-work clave: <em>«{LEAN_INCEPTION_MANIFESTO.preWorkPrinciple.experienceQuote}»</em></span>
              <span className="text-[10px] font-mono text-[#0984e3]">Secuenciador & Canvas MVP</span>
            </div>
          </div>

          {/* Service Challenges Section */}
          <div>
            <h2 className="text-xs font-bold text-zinc-900 uppercase tracking-wider mb-3 font-mono border-b border-zinc-300 pb-1">
              02 / Tipos de Desafíos & Especialidades
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {SERVICE_CHALLENGES.map((c) => (
                <div key={c.id} className="space-y-1 border border-[#e2e5eb] p-3 bg-white rounded-lg">
                  <h3 className="font-bold text-zinc-900 font-sans">{c.title}</h3>
                  <p className="text-zinc-600 leading-relaxed text-[11px]">{c.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Work Experience */}
          <div>
            <h2 className="text-xs font-bold text-zinc-900 uppercase tracking-wider mb-3 font-mono border-b border-zinc-300 pb-1">
              03 / Trayectoria Profesional
            </h2>
            <div className="space-y-4">
              {EXPERIENCE_TIMELINE.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                    <h3 className="text-sm font-bold text-zinc-900">
                      {item.role} <span className="font-normal text-zinc-600">— {item.company}</span>
                    </h3>
                    <span className="text-xs font-mono text-[#007aff] font-semibold">
                      {item.period}
                    </span>
                  </div>

                  <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-zinc-700">
                    {item.achievements.map((ach, aIdx) => (
                      <li key={aIdx}>{ach}</li>
                    ))}
                  </ul>

                  <div className="text-[11px] text-zinc-500 font-mono pt-0.5">
                    Toolkit: {item.technologies.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Competencies */}
          <div>
            <h2 className="text-xs font-bold text-zinc-900 uppercase tracking-wider mb-3 font-mono border-b border-zinc-300 pb-1">
              04 / Competencias & AI First
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {SKILL_GROUPS.map((grp) => (
                <div key={grp.id} className="space-y-1">
                  <h4 className="font-bold text-zinc-900 text-[11px]">
                    {grp.title}
                  </h4>
                  <p className="text-zinc-600 leading-relaxed text-[11px]">
                    {grp.skills.map(s => s.name).join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Footer note */}
          <div className="border-t border-zinc-200 pt-3 text-xs text-zinc-500 flex flex-col sm:flex-row justify-between gap-1 font-mono">
            <span>Mitsoto Arellano · Service Design · Lean Inception</span>
            <span>http://mitsotoarellano.com</span>
          </div>

        </div>

      </div>
    </div>
  );
};
