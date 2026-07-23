import React from 'react';

export const HeroSection: React.FC = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative min-h-[90vh] flex flex-col justify-center pt-28 pb-16 px-6 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 -right-1/4 w-[500px] h-[500px] bg-[#00daf3]/10 rounded-full blur-[140px]"></div>
        <div className="absolute bottom-10 -left-1/4 w-[450px] h-[450px] bg-[#c0c1ff]/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-[1280px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 my-auto">
        {/* Left Column: Hero Copy */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1c2b3c] border border-[#3b494c]/40 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00daf3] animate-pulse"></span>
            <span className="font-label-tech text-xs text-[#bac9cc] uppercase tracking-wider font-semibold">
              Disponible para proyectos
            </span>
          </div>

          <h1 className="font-headline-xl text-[#d4e4fa]">
            Desarrolladora Web <br />
            <span className="text-[#00daf3] bg-gradient-to-r from-[#00daf3] via-[#c3f5ff] to-[#9cf0ff] bg-clip-text text-transparent">
              Full Stack
            </span>
          </h1>

          <p className="font-body-lg text-[#bac9cc] max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Con más de <strong className="text-[#d4e4fa] font-semibold">2 años de experiencia</strong> construyendo aplicaciones web completas, eficientes y escalables. Especializada en transformar requerimientos complejos en soluciones digitales de código limpio e interfaces impecables.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
            <button
              onClick={() => scrollTo('proyectos')}
              className="px-8 py-4 bg-[#00e5ff] text-[#00363d] font-label-tech font-bold rounded-xl flex items-center gap-2 hover:bg-[#00daf3] hover:shadow-[0_0_20px_rgba(0,218,243,0.3)] transition-all active:scale-95 group"
            >
              <span>Ver Proyectos</span>
              <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </button>

            <button
              onClick={() => scrollTo('sobre-mi')}
              className="px-8 py-4 border border-[#00daf3]/60 text-[#c3f5ff] font-label-tech font-bold rounded-xl hover:bg-[#00daf3]/10 transition-all active:scale-95 flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-base">person</span>
              <span>Mi Historia</span>
            </button>
          </div>
        </div>

        {/* Right Column: High Tech Portrait Display */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-72 h-72 sm:w-88 sm:h-88 lg:w-96 lg:h-96">
            {/* Animated outer rings */}
            <div className="absolute -inset-4 border border-[#3b494c]/40 rounded-full animate-[spin_25s_linear_infinite]"></div>
            <div className="absolute -inset-8 border-t-2 border-[#00daf3]/40 rounded-full animate-[spin_12s_linear_infinite]"></div>

            {/* Profile image container */}
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-[#1c2b3c] shadow-2xl relative z-10 bg-[#0d1c2d]">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop"
                alt="Silvana Ledezma - Desarrolladora Web Full Stack"
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Floating Badge 1 */}
            <div className="absolute top-2 -left-4 glass-card px-4 py-2.5 rounded-xl z-20 flex items-center gap-2.5 shadow-lg border border-[#00daf3]/30 animate-bounce" style={{ animationDuration: '4s' }}>
              <div className="w-8 h-8 rounded-lg bg-[#00e5ff]/20 flex items-center justify-center text-[#00daf3]">
                <span className="material-symbols-outlined text-lg">code</span>
              </div>
              <div>
                <p className="font-label-tech text-xs text-[#d4e4fa] font-bold">React & Next.js</p>
                <p className="font-label-tech text-[10px] text-[#bac9cc]">Expertise Frontend</p>
              </div>
            </div>

            {/* Floating Badge 2 */}
            <div className="absolute bottom-6 -right-4 glass-card px-4 py-2.5 rounded-xl z-20 flex items-center gap-2.5 shadow-lg border border-[#c0c1ff]/30 animate-bounce" style={{ animationDuration: '5s' }}>
              <div className="w-8 h-8 rounded-lg bg-[#c0c1ff]/20 flex items-center justify-center text-[#c0c1ff]">
                <span className="material-symbols-outlined text-lg">database</span>
              </div>
              <div>
                <p className="font-label-tech text-xs text-[#d4e4fa] font-bold">Supabase & SQL</p>
                <p className="font-label-tech text-[10px] text-[#bac9cc]">Backend Architecture</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tech Stack Banner */}
      <div className="w-full max-w-[1280px] mx-auto mt-16 pt-8 border-t border-[#3b494c]/20">
        <p className="text-center font-label-tech text-xs text-[#bac9cc]/70 uppercase tracking-widest mb-6">
          TECNOLOGÍAS PRINCIPALES & HERRAMIENTAS
        </p>
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10 items-center text-[#bac9cc]">
          {[
            { icon: 'code', label: 'HTML5 / CSS3' },
            { icon: 'javascript', label: 'JAVASCRIPT' },
            { icon: 'token', label: 'REACT' },
            { icon: 'style', label: 'TAILWIND CSS' },
            { icon: 'database', label: 'SUPABASE' },
            { icon: 'architecture', label: 'NODE.JS' },
            { icon: 'terminal', label: 'GITHUB' }
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 font-label-tech text-xs tracking-wider px-3 py-1.5 rounded-md bg-[#122131]/60 border border-[#3b494c]/30 hover:border-[#00daf3]/40 hover:text-[#00daf3] transition-all"
            >
              <span className="material-symbols-outlined text-sm text-[#00daf3]">{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
