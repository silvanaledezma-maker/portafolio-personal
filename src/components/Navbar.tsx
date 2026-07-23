import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenAdmin: () => void;
  isAdminLoggedIn: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenResume,
  onOpenAdmin,
  isAdminLoggedIn,
}) => {
  const [activeSection, setActiveSection] = useState('inicio');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['inicio', 'experiencia', 'habilidades', 'proyectos', 'sobre-mi', 'contacto'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'experiencia', label: 'Experiencia' },
    { id: 'habilidades', label: 'Habilidades' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'sobre-mi', label: 'Sobre Mí' },
    { id: 'contacto', label: 'Contacto' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#051424]/85 backdrop-blur-xl border-b border-[#3b494c]/40 py-3 shadow-lg'
          : 'bg-[#051424]/60 backdrop-blur-md border-b border-[#3b494c]/20 py-4'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 flex justify-between items-center">
        {/* Brand logo */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('inicio');
          }}
          className="font-headline-md font-bold text-[#d4e4fa] flex items-center gap-2 group"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#00daf3] animate-pulse"></span>
          <span className="group-hover:text-[#c3f5ff] transition-colors">
            Silvana Ledezma
          </span>
          <span className="font-label-tech text-xs text-[#00daf3] px-2 py-0.5 rounded bg-[#1c2b3c] hidden sm:inline-block">
            dev
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`font-body-md text-sm transition-colors relative py-1 ${
                  isActive
                    ? 'text-[#c3f5ff] font-bold'
                    : 'text-[#bac9cc] hover:text-[#c3f5ff]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#00daf3] rounded-full transition-all"></span>
                )}
              </a>
            );
          })}
        </div>

        {/* Actions & Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onOpenAdmin}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-label-tech text-xs bg-[#122131] border border-[#3b494c]/60 text-[#d4e4fa] hover:border-[#00daf3]/50 hover:text-[#00daf3] transition-all"
            title={isAdminLoggedIn ? "Ir al Panel de Administración" : "Iniciar Sesión en el Admin Panel"}
          >
            <span className="material-symbols-outlined text-base">
              {isAdminLoggedIn ? 'dashboard' : 'admin_panel_settings'}
            </span>
            <span>{isAdminLoggedIn ? 'Panel Admin' : 'Admin'}</span>
          </button>

          <button
            onClick={onOpenResume}
            className="bg-[#00e5ff] text-[#00363d] px-5 py-2 rounded-lg font-label-tech text-xs font-bold hover:bg-[#00daf3] hover:shadow-[0_0_15px_rgba(0,229,255,0.3)] transition-all active:scale-95 flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-sm">download</span>
            <span>Descargar CV</span>
          </button>
        </div>

        {/* Mobile Hamburger toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#d4e4fa] hover:text-[#00daf3] focus:outline-none"
          aria-label="Abrir menú"
        >
          <span className="material-symbols-outlined text-2xl">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0d1c2d]/95 backdrop-blur-2xl border-b border-[#3b494c]/50 px-6 py-6 flex flex-col gap-4 animate-in slide-in-from-top-4 duration-200">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.id);
              }}
              className={`font-body-md py-2 border-b border-[#3b494c]/20 text-base ${
                activeSection === link.id
                  ? 'text-[#00daf3] font-bold pl-2 border-l-2 border-[#00daf3]'
                  : 'text-[#bac9cc]'
              }`}
            >
              {link.label}
            </a>
          ))}

          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full bg-[#00e5ff] text-[#00363d] py-3 rounded-lg font-label-tech text-sm font-bold flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">download</span>
              <span>Descargar CV</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full bg-[#1c2b3c] text-[#d4e4fa] border border-[#3b494c] py-3 rounded-lg font-label-tech text-sm flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">
                {isAdminLoggedIn ? 'dashboard' : 'admin_panel_settings'}
              </span>
              <span>{isAdminLoggedIn ? 'Panel de Control' : 'Acceso Admin'}</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
