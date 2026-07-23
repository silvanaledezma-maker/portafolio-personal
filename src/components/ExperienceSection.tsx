import React from 'react';
import { EXPERIENCES } from '../data/initialData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experiencia" className="py-24 px-6 relative bg-[#051424]">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center md:text-left mb-12">
          <span className="font-label-tech text-xs text-[#00daf3] tracking-widest uppercase mb-2 block font-semibold">
            TRAYECTORIA
          </span>
          <h2 className="font-headline-lg text-[#d4e4fa]">
            Experiencia Laboral
          </h2>
          <p className="font-body-md text-[#bac9cc] max-w-2xl mt-3">
            Más de 2 años creando soluciones de software robustas, liderando el desarrollo de interfaces responsivas y sistemas de base de datos relacionales.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="relative pl-6 sm:pl-8 space-y-10 max-w-4xl mx-auto md:mx-0">
          {/* Vertical axis line */}
          <div className="absolute left-2.5 sm:left-3.5 top-3 bottom-3 w-0.5 bg-gradient-to-b from-[#00daf3] via-[#3131c0] to-[#3b494c]/40"></div>

          {EXPERIENCES.map((exp) => (
            <div key={exp.id} className="relative group">
              {/* Timeline node icon */}
              <div className="absolute -left-6 sm:-left-8 top-1 w-5 h-5 rounded-full border-2 border-[#00daf3] bg-[#051424] group-hover:bg-[#00daf3] transition-colors flex items-center justify-center shadow-[0_0_10px_rgba(0,218,243,0.4)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c3f5ff]"></span>
              </div>

              {/* Card content */}
              <div className="glass-card p-6 sm:p-8 rounded-xl border border-[#3b494c]/30 hover:border-[#00daf3]/40 transition-all duration-300">
                <div className="flex flex-wrap justify-between items-baseline gap-2 mb-2">
                  <span className="font-label-tech text-xs text-[#00daf3] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-[#1c2b3c]">
                    {exp.period}
                  </span>
                  <span className="font-label-tech text-xs text-[#bac9cc] font-medium flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm text-[#00daf3]">domain</span>
                    {exp.company}
                  </span>
                </div>

                <h3 className="font-headline-md text-xl sm:text-2xl text-[#d4e4fa] mb-3">
                  {exp.role}
                </h3>

                <p className="font-body-md text-[#bac9cc] mb-4 leading-relaxed">
                  {exp.description}
                </p>

                {/* Highlights list */}
                {exp.highlights && exp.highlights.length > 0 && (
                  <div className="pt-3 border-t border-[#3b494c]/30 space-y-2">
                    <p className="font-label-tech text-xs text-[#d4e4fa] font-semibold uppercase tracking-wider">
                      LOGROS Y RESPONSABILIDADES:
                    </p>
                    <ul className="space-y-1.5">
                      {exp.highlights.map((h, i) => (
                        <li key={i} className="font-body-md text-sm text-[#bac9cc] flex items-start gap-2">
                          <span className="material-symbols-outlined text-xs text-[#00daf3] mt-1 shrink-0">
                            check_circle
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
