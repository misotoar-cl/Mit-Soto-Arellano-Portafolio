import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ContactSubmission } from '../types/portfolio';
import { ArrowRight, Copy, Check, ArrowUpRight, Mail, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleDownloadVCard = () => {
    const vCardData = `BEGIN:VCARD
VERSION:3.0
FN:${PERSONAL_INFO.legalName}
N:Arellano;Mitchel;Soto;;
TITLE:${PERSONAL_INFO.title}
EMAIL;TYPE=INTERNET;TYPE=WORK:${PERSONAL_INFO.email}
URL:${PERSONAL_INFO.website}
NOTE:Diseñadora de Servicios & Estratega UX
END:VCARD`;

    const blob = new Blob([vCardData], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'mitsoto-arellano.vcf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!formData.fullName.trim()) {
      setFormError('Por favor ingresa tu nombre.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setFormError('Por favor ingresa un correo electrónico válido.');
      return;
    }
    if (!formData.message.trim() || formData.message.trim().length < 5) {
      setFormError('Por favor incluye un breve mensaje con tu requerimiento.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const submission: ContactSubmission = {
        id: 'msg_' + Date.now(),
        timestamp: new Date().toISOString(),
        fullName: formData.fullName,
        email: formData.email,
        serviceRequested: 'Consulta Directa',
        challengeType: 'diagnostico',
        budgetOrTimeline: 'Estándar',
        message: formData.message,
      };

      try {
        const stored = JSON.parse(localStorage.getItem('mitsoto_service_inquiries') || '[]');
        stored.push(submission);
        localStorage.setItem('mitsoto_service_inquiries', JSON.stringify(stored));
      } catch (err) {
        console.error('Local save error', err);
      }

      setIsSubmitting(false);
      setSubmitted(true);
    }, 500);
  };

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-8 max-w-5xl mx-auto" aria-labelledby="contact-title">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 mb-8 border-b border-[#d8dde4] gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-sans font-medium text-zinc-600 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#1dd1a1]" aria-hidden="true" />
            <span className="font-semibold text-zinc-900">Contacto & Alianzas</span>
            <span className="text-zinc-400">·</span>
            <span>Mail.app & Diálogo</span>
          </div>
          <h1 id="contact-title" className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk']">
            Iniciar Conversación
          </h1>
        </div>

        <p className="text-xs sm:text-sm text-zinc-600 font-sans max-w-sm">
          Disponible para iniciativas de Diagnóstico, Discovery, Lean Inception y Estrategia.
        </p>
      </div>

      {/* 2-Column Mail.app compose layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Contact Card */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl bg-gradient-to-b from-white to-[#f4f6f9] border border-[#cbd0d8] p-5 sm:p-6 space-y-4 shadow-xs">
            <div>
              <span className="text-xs font-mono text-[#007aff] font-bold block mb-1">
                Contacto Directo
              </span>
              <h2 className="text-xl font-bold font-sans text-zinc-900">
                {PERSONAL_INFO.name}
              </h2>
              <p className="text-xs text-zinc-500 font-sans">
                {PERSONAL_INFO.title}
              </p>
            </div>

            {/* Email field card */}
            <div className="p-3 rounded-lg bg-white border border-[#d8dde4] flex items-center justify-between shadow-2xs">
              <div>
                <span className="text-[10px] font-sans text-zinc-500 block font-semibold uppercase">Correo Electrónico:</span>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-xs sm:text-sm font-mono text-[#0060d4] hover:underline font-semibold"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="aqua-btn-metal p-1.5 rounded-md cursor-pointer focus-visible:outline-none"
                aria-label="Copiar correo electrónico al portapapeles"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-[#007aff]" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5 text-zinc-600" aria-hidden="true" />}
              </button>
            </div>
            {copiedEmail && (
              <div role="status" aria-live="polite" className="sr-only">
                Correo copiado al portapapeles
              </div>
            )}

            {/* Quick Details */}
            <div className="space-y-2 text-xs font-sans border-t border-[#e2e5eb] pt-4 text-zinc-700">
              <div className="flex justify-between py-0.5">
                <span className="text-zinc-500">Disponibilidad:</span>
                <span className="text-emerald-700 font-bold">Inmediata (Q4 / 2026)</span>
              </div>
              <div className="flex justify-between py-0.5">
                <span className="text-zinc-500">Modalidad:</span>
                <span className="text-zinc-800 font-medium">Remoto o por Hitos</span>
              </div>
              <div className="flex justify-between py-0.5">
                <span className="text-zinc-500">Sitio Web:</span>
                <a
                  href="http://Mitsotoarellano.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#007aff] hover:underline flex items-center gap-1 font-medium"
                >
                  <span>Mitsotoarellano.com</span>
                  <ArrowUpRight className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* vCard download button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleDownloadVCard}
                className="w-full aqua-btn-metal py-2 rounded-lg text-xs font-sans font-medium text-zinc-800 cursor-pointer focus-visible:outline-none"
              >
                Descargar Contacto (.vcf)
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Mail Compose Form */}
        <div className="lg:col-span-7">
          <div className="rounded-xl bg-white border border-[#cbd0d8] p-5 sm:p-7 shadow-xs">
            {submitted ? (
              <div 
                role="status" 
                aria-live="polite" 
                className="py-10 text-center space-y-3 animate-in fade-in"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-b from-[#62b1ff] to-[#0f6fe4] text-white flex items-center justify-center font-bold text-xl mx-auto shadow-md" aria-hidden="true">
                  ✓
                </div>
                <h3 className="text-xl font-bold font-sans text-zinc-900">
                  Mensaje Transmitido
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 max-w-sm mx-auto leading-relaxed">
                  Gracias por escribir. Te responderé en menos de 24 horas hábiles.
                </p>
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ fullName: '', email: '', message: '' });
                    }}
                    className="aqua-btn-blue px-5 py-2 rounded-md text-xs font-sans font-bold cursor-pointer focus-visible:outline-none"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3.5" aria-label="Formulario de contacto">
                <div className="flex items-center justify-between pb-2.5 border-b border-[#e2e5eb] text-xs font-sans">
                  <span className="font-bold text-zinc-800 uppercase tracking-wider text-[11px] flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#007aff]" aria-hidden="true" />
                    <span>Redactar Mensaje</span>
                  </span>
                  <span className="text-zinc-400 font-mono text-[10px]">MAIL.APP FORMAT</span>
                </div>

                {formError && (
                  <div 
                    id="contact-form-error"
                    role="alert" 
                    aria-live="assertive" 
                    className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-xs font-sans text-red-700 flex items-center gap-2"
                  >
                    <span className="font-bold text-red-600" aria-hidden="true">[!]</span>
                    <span>{formError}</span>
                  </div>
                )}

                <div>
                  <label htmlFor="contact-fullname" className="block text-xs font-sans text-zinc-700 font-semibold mb-1">
                    De (Tu Nombre) <span className="text-[#d82b24]" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-fullname"
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={formError ? true : false}
                    aria-describedby={formError ? 'contact-form-error' : undefined}
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Ej. Martín Larraín"
                    className="w-full px-3 py-2 rounded-md bg-[#fafbfd] border border-[#cbd0d8] text-zinc-900 text-xs font-sans focus:border-[#007aff] focus:bg-white focus-visible:outline-none shadow-inner"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-sans text-zinc-700 font-semibold mb-1">
                    Correo Electrónico <span className="text-[#d82b24]" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    aria-required="true"
                    aria-invalid={formError ? true : false}
                    aria-describedby={formError ? 'contact-form-error' : undefined}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="martin@empresa.com"
                    className="w-full px-3 py-2 rounded-md bg-[#fafbfd] border border-[#cbd0d8] text-zinc-900 text-xs font-sans focus:border-[#007aff] focus:bg-white focus-visible:outline-none shadow-inner"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-sans text-zinc-700 font-semibold mb-1">
                    Mensaje / Desafío de Servicio <span className="text-[#d82b24]" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    aria-required="true"
                    aria-invalid={formError ? true : false}
                    aria-describedby={formError ? 'contact-form-error' : undefined}
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Cuéntame brevemente sobre tu servicio o proyecto..."
                    className="w-full px-3 py-2 rounded-md bg-[#fafbfd] border border-[#cbd0d8] text-zinc-900 text-xs font-sans focus:border-[#007aff] focus:bg-white focus-visible:outline-none shadow-inner leading-relaxed"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full aqua-btn-blue py-2.5 rounded-md text-xs font-sans font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 focus-visible:outline-none transition-transform active:scale-98"
                  >
                    {isSubmitting ? (
                      <span>Transmitiendo...</span>
                    ) : (
                      <>
                        <span>Enviar Mensaje</span>
                        <Send className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

      </div>

    </section>
  );
};
