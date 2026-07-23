import React from 'react';

interface FooterProps {
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  return (
    <footer className="bg-[#010f1f] border-t border-[#3b494c]/30 py-12 px-6 text-[#bac9cc]">
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Brand */}
        <div className="text-center md:text-left space-y-1">
          <p className="font-headline-md text-lg text-[#d4e4fa] font-bold flex items-center justify-center md:justify-start gap-2">
            <span>Silvana Ledezma</span>
            <span className="font-label-tech text-xs text-[#00daf3] px-2 py-0.5 rounded bg-[#1c2b3c]">
              dev
            </span>
          </p>
          <p className="font-body-md text-xs text-[#bac9cc]/80">
            Desarrolladora Web Full Stack &bull; React &bull; Supabase &bull; Node.js
          </p>
        </div>

        {/* Social / Direct Links */}
        <div className="flex items-center gap-6 font-label-tech text-xs">
          <a
            href="https://github.com/silvanaledezma"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00daf3] transition-colors flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-base">code</span>
            <span>GitHub</span>
          </a>
          <a
            href="https://linkedin.com/in/silvanaledezmadev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00daf3] transition-colors flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-base">account_circle</span>
            <span>LinkedIn</span>
          </a>
          <button
            onClick={onOpenAdmin}
            className="hover:text-[#00daf3] transition-colors flex items-center gap-1 text-[#bac9cc]"
          >
            <span className="material-symbols-outlined text-base">admin_panel_settings</span>
            <span>Acceso Admin</span>
          </button>
        </div>

        {/* Copyright */}
        <div className="text-center md:text-right font-label-tech text-xs text-[#bac9cc]/60">
          &copy; {new Date().getFullYear()} Silvana Ledezma. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};
