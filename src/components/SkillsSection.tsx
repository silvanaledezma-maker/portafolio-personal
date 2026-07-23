import React from 'react';
import {
  SKILL_BARS,
  PROGRAMMING_LANGUAGES,
  FRAMEWORKS_AND_TOOLS,
  PROJECT_TYPES,
} from '../data/initialData';

export const SkillsSection: React.FC = () => {
  return (
    <section id="habilidades" className="py-24 px-6 relative bg-[#010f1f]/80">
      <div className="max-w-[1280px] mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center md:text-left">
          <span className="font-label-tech text-xs text-[#00daf3] tracking-widest uppercase mb-2 block font-semibold">
            COMPETENCIAS
          </span>
          <h2 className="font-headline-lg text-[#d4e4fa]">
            Habilidades & Especialidades
          </h2>
          <p className="font-body-md text-[#bac9cc] max-w-2xl mt-3">
            Dominio de stack moderno full stack, mejores prácticas de código limpio y desarrollo orientado a rendimiento e Inteligencia Artificial.
          </p>
        </div>

        {/* Skill Progress Bars Section */}
        <div className="glass-panel p-8 rounded-2xl border border-[#3b494c]/40 space-y-6">
          <div className="flex items-center gap-3 border-b border-[#3b494c]/30 pb-4">
            <span className="material-symbols-outlined text-[#00daf3] text-2xl">bar_chart</span>
            <div>
              <h3 className="font-headline-md text-xl text-[#d4e4fa]">
                Nivel de Dominio Técnico
              </h3>
              <p className="font-label-tech text-xs text-[#bac9cc]">
                Evaluación en desarrollo, arquitectura e inteligencia artificial
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
            {SKILL_BARS.map((skill, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between items-center text-sm font-label-tech">
                  <span className="text-[#d4e4fa] font-bold flex items-center gap-2">
                    {skill.icon && (
                      <span className="material-symbols-outlined text-base text-[#00daf3]">
                        {skill.icon}
                      </span>
                    )}
                    {skill.name}
                  </span>
                  <span className="text-[#00daf3] font-mono">{skill.level}%</span>
                </div>

                <div className="w-full h-3 bg-[#0d1c2d] rounded-full overflow-hidden p-0.5 border border-[#3b494c]/30">
                  <div
                    className="h-full bg-gradient-to-r from-[#3131c0] via-[#00daf3] to-[#c3f5ff] rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(0,218,243,0.5)]"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Languages & Frameworks 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Programming Languages */}
          <div className="glass-card p-6 sm:p-8 rounded-2xl border border-[#3b494c]/30">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-[#00daf3] text-2xl">code</span>
              <h3 className="font-headline-md text-xl text-[#d4e4fa]">
                Lenguajes de Programación
              </h3>
            </div>
            <div className="space-y-3">
              {PROGRAMMING_LANGUAGES.map((lang, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center p-3.5 rounded-xl bg-[#122131]/70 border border-[#3b494c]/20 hover:border-[#00daf3]/30 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#00daf3]">
                      {lang.icon}
                    </span>
                    <span className="font-body-md text-[#d4e4fa] font-semibold">
                      {lang.name}
                    </span>
                  </div>
                  <span className="font-label-tech text-xs text-[#00daf3] bg-[#1c2b3c] px-3 py-1 rounded-full border border-[#3b494c]/40">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Frameworks & Tools */}
          <div className="glass-card p-6 sm:p-8 rounded-2xl border border-[#3b494c]/30">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-[#00daf3] text-2xl">construction</span>
              <h3 className="font-headline-md text-xl text-[#d4e4fa]">
                Frameworks & Herramientas
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FRAMEWORKS_AND_TOOLS.map((tool, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#122131]/70 border border-[#3b494c]/20 hover:border-[#00daf3]/30 transition-all space-y-1"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-body-md text-[#d4e4fa] font-bold text-sm">
                      {tool.name}
                    </span>
                    <span className="font-label-tech text-[10px] text-[#bac9cc] bg-[#1c2b3c] px-2 py-0.5 rounded">
                      {tool.category}
                    </span>
                  </div>
                  <p className="font-body-md text-xs text-[#bac9cc]/80">
                    {tool.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Project Types Grid */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#00daf3] text-2xl">layers</span>
            <h3 className="font-headline-md text-xl text-[#d4e4fa]">
              Tipos de Proyectos Realizados
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROJECT_TYPES.map((pt, idx) => (
              <div
                key={idx}
                className="glass-card p-6 rounded-xl border border-[#3b494c]/30 hover:border-[#00daf3]/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#00e5ff]/10 border border-[#00e5ff]/20 flex items-center justify-center text-[#00daf3] mb-4">
                    <span className="material-symbols-outlined text-2xl">{pt.icon}</span>
                  </div>
                  <h4 className="font-headline-md text-base text-[#d4e4fa] mb-2 font-semibold">
                    {pt.title}
                  </h4>
                  <p className="font-body-md text-xs text-[#bac9cc] leading-relaxed mb-4">
                    {pt.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#3b494c]/20">
                  {pt.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="font-label-tech text-[10px] text-[#00daf3] bg-[#122131] px-2 py-0.5 rounded border border-[#3b494c]/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
