import React from 'react';
import { EXPERIENCES, SKILL_BARS, PROGRAMMING_LANGUAGES } from '../data/initialData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    const resumeText = `
SILVANA LEDEZMA - DESARROLLADORA WEB FULL STACK
Contacto: contacto@silvanaledezma.tech
Ubicación: Remoto - LATAM / Global

RESUMEN PROFESIONAL:
Desarrolladora Web Full Stack con más de 2 años de experiencia construyendo aplicaciones web eficientes, sistemas e-commerce y servicios de base de datos relacionales con React, Tailwind CSS, Supabase y Node.js.

EXPERIENCIA LABORAL:
${EXPERIENCES.map((e) => `- ${e.role} @ ${e.company} (${e.period})\n  ${e.description}\n`).join('\n')}

HABILIDADES TÉCNICAS:
${PROGRAMMING_LANGUAGES.map((l) => `- ${l.name} (${l.level})`).join('\n')}
${SKILL_BARS.map((s) => `- ${s.name}: ${s.level}%`).join('\n')}
    `.trim();

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Silvana_Ledezma_CV_Desarrolladora_Web.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#010f1f]/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl glass-panel rounded-2xl border border-[#3b494c]/60 overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-[#3b494c]/30 flex items-center justify-between bg-[#0d1c2d]">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#00daf3] text-2xl">description</span>
            <div>
              <h3 className="font-headline-md text-lg text-[#d4e4fa]">
                Curriculum Vitae - Silvana Ledezma
              </h3>
              <p className="font-label-tech text-xs text-[#bac9cc]">
                Desarrolladora Web Full Stack &bull; Formato Digital
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#bac9cc] hover:text-[#d4e4fa] hover:bg-[#1c2b3c] rounded-lg transition-all"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-8 overflow-y-auto space-y-8 bg-[#051424]">
          {/* Header Info */}
          <div className="border-b border-[#3b494c]/30 pb-6 space-y-2">
            <h2 className="font-headline-lg text-3xl text-[#d4e4fa]">Silvana Ledezma</h2>
            <p className="font-label-tech text-sm text-[#00daf3] font-semibold">
              Desarrolladora Web Full Stack
            </p>
            <p className="font-body-md text-sm text-[#bac9cc]">
              Contacto: contacto@silvanaledezma.tech &bull; Modalidad: Remoto / Global
            </p>
          </div>

          {/* Profile Summary */}
          <div className="space-y-2">
            <h4 className="font-headline-md text-base text-[#d4e4fa] font-bold uppercase tracking-wider text-[#00daf3]">
              Resumen Profesional
            </h4>
            <p className="font-body-md text-sm text-[#bac9cc] leading-relaxed">
              Profesional del desarrollo web con más de 2 años de trayectoria dedicada al diseño y programación de aplicaciones web de alto rendimiento. Experta en el ecosistema JavaScript/TypeScript, React, Supabase y Node.js.
            </p>
          </div>

          {/* Experience */}
          <div className="space-y-4">
            <h4 className="font-headline-md text-base text-[#d4e4fa] font-bold uppercase tracking-wider text-[#00daf3]">
              Experiencia Relevante
            </h4>
            <div className="space-y-4">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="p-4 rounded-xl bg-[#122131] border border-[#3b494c]/30 space-y-1">
                  <div className="flex justify-between items-baseline">
                    <span className="font-body-md font-bold text-[#d4e4fa]">{exp.role}</span>
                    <span className="font-label-tech text-xs text-[#00daf3]">{exp.period}</span>
                  </div>
                  <p className="font-label-tech text-xs text-[#bac9cc]">{exp.company}</p>
                  <p className="font-body-md text-xs text-[#bac9cc] pt-1">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Skills */}
          <div className="space-y-3">
            <h4 className="font-headline-md text-base text-[#d4e4fa] font-bold uppercase tracking-wider text-[#00daf3]">
              Habilidades Clave
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SKILL_BARS.map((s, i) => (
                <div key={i} className="p-2.5 rounded-lg bg-[#122131] border border-[#3b494c]/30 text-xs font-label-tech text-[#d4e4fa] flex justify-between">
                  <span>{s.name}</span>
                  <span className="text-[#00daf3]">{s.level}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-[#3b494c]/30 bg-[#0d1c2d] flex justify-between items-center">
          <button
            onClick={handleDownload}
            className="px-6 py-2.5 bg-[#00e5ff] text-[#00363d] font-label-tech font-bold text-xs rounded-xl hover:bg-[#00daf3] transition-all flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-base">download</span>
            <span>Descargar Archivo CV</span>
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-[#1c2b3c] text-[#bac9cc] font-label-tech text-xs rounded-xl hover:text-[#d4e4fa] transition-all"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
