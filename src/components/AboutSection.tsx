import React from 'react';

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre-mi" className="py-24 px-6 relative bg-[#010f1f]/90">
      <div className="max-w-[1280px] mx-auto space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Avatar & Decorative Elements */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-2 bg-gradient-to-r from-[#00daf3] to-[#3131c0] rounded-2xl blur-lg opacity-30"></div>
              <div className="glass-panel p-4 rounded-2xl border border-[#3b494c]/40 relative z-10 bg-[#0d1c2d]">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop"
                  alt="Silvana Ledezma en su espacio de trabajo"
                  className="w-full h-80 object-cover rounded-xl"
                />
                <div className="pt-4 text-center">
                  <h3 className="font-headline-md text-lg text-[#d4e4fa] font-bold">
                    Silvana Ledezma
                  </h3>
                  <p className="font-label-tech text-xs text-[#00daf3]">
                    Desarrolladora Web Full Stack
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-label-tech text-xs text-[#00daf3] tracking-widest uppercase mb-2 block font-semibold">
                BIOGRAFÍA & FILOSOFÍA
              </span>
              <h2 className="font-headline-lg text-[#d4e4fa]">
                Sobre Mí
              </h2>
            </div>

            <p className="font-body-lg text-[#bac9cc] leading-relaxed">
              ¡Hola! Soy <strong className="text-[#d4e4fa]">Silvana Ledezma</strong>, apasionada desarrolladora web especializada en crear soluciones digitales de alto impacto. Mi enfoque combina rigurosidad técnica en el backend con una sensibilidad estética refinada en el frontend.
            </p>

            <p className="font-body-md text-[#bac9cc] leading-relaxed">
              A lo largo de más de 2 años en la industria del desarrollo de software, he colaborado en la concepción y lanzamiento de plataformas e-commerce, sistemas SaaS y aplicaciones con integración de Inteligencia Artificial. Me motiva construir código mantenible, accesible y modular que escale sin problemas.
            </p>

            {/* Core Values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#122131] border border-[#3b494c]/30 flex items-start gap-3">
                <span className="material-symbols-outlined text-[#00daf3] text-xl mt-0.5">verified</span>
                <div>
                  <h4 className="font-headline-md text-sm text-[#d4e4fa] font-bold">Código Limpio</h4>
                  <p className="font-body-md text-xs text-[#bac9cc] mt-1">Estándares estrictos de TypeScript, modularidad y legibilidad.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#122131] border border-[#3b494c]/30 flex items-start gap-3">
                <span className="material-symbols-outlined text-[#00daf3] text-xl mt-0.5">speed</span>
                <div>
                  <h4 className="font-headline-md text-sm text-[#d4e4fa] font-bold">Alto Rendimiento</h4>
                  <p className="font-body-md text-xs text-[#bac9cc] mt-1">Optimización de carga, bundle splitting y consultas SQL eficientes.</p>
                </div>
              </div>
            </div>

            {/* Quick Stat Counters */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#3b494c]/30 text-center">
              <div>
                <p className="font-headline-lg text-3xl text-[#00daf3] font-bold">2+</p>
                <p className="font-label-tech text-xs text-[#bac9cc] mt-1">Años de Exp.</p>
              </div>
              <div>
                <p className="font-headline-lg text-3xl text-[#00daf3] font-bold">25+</p>
                <p className="font-label-tech text-xs text-[#bac9cc] mt-1">Proyectos</p>
              </div>
              <div>
                <p className="font-headline-lg text-3xl text-[#00daf3] font-bold">100%</p>
                <p className="font-label-tech text-xs text-[#bac9cc] mt-1">Garantía de Calidad</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
