import React, { useEffect } from 'react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#010f1f]/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl glass-panel rounded-2xl border border-[#3b494c]/60 overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
        {/* Modal Header Bar */}
        <div className="p-6 border-b border-[#3b494c]/30 flex items-center justify-between bg-[#0d1c2d]">
          <div className="flex items-center gap-3">
            <span className="font-label-tech text-xs text-[#00daf3] bg-[#1c2b3c] px-3 py-1 rounded-full border border-[#3b494c]/40">
              {project.category}
            </span>
            <span className="font-label-tech text-xs text-[#bac9cc] flex items-center gap-1">
              <span className="material-symbols-outlined text-sm text-[#00daf3]">visibility</span>
              {project.views} vistas
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#bac9cc] hover:text-[#d4e4fa] hover:bg-[#1c2b3c] rounded-lg transition-all"
            aria-label="Cerrar modal"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Project Image */}
          <div className="relative h-64 sm:h-80 rounded-xl overflow-hidden bg-[#0d1c2d] border border-[#3b494c]/30">
            <img
              src={project.image_url}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Title & Description */}
          <div className="space-y-3">
            <h2 className="font-headline-lg text-2xl sm:text-3xl text-[#d4e4fa]">
              {project.title}
            </h2>
            <p className="font-body-md text-[#bac9cc] leading-relaxed text-base">
              {project.description}
            </p>
          </div>

          {/* Tech Stack */}
          <div className="space-y-2 pt-2 border-t border-[#3b494c]/30">
            <h4 className="font-label-tech text-xs text-[#d4e4fa] font-bold uppercase tracking-wider">
              TECNOLOGÍAS Y LIBRERÍAS
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="font-label-tech text-xs text-[#00daf3] bg-[#122131] px-3 py-1 rounded-lg border border-[#3b494c]/40 font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-6 border-t border-[#3b494c]/30 bg-[#0d1c2d] flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-[#00e5ff] text-[#00363d] font-label-tech font-bold text-xs rounded-xl hover:bg-[#00daf3] transition-all flex items-center gap-2"
              >
                <span>Ver Proyecto en Vivo</span>
                <span className="material-symbols-outlined text-base">open_in_new</span>
              </a>
            )}

            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-[#122131] border border-[#3b494c] text-[#d4e4fa] font-label-tech text-xs rounded-xl hover:border-[#00daf3] hover:text-[#00daf3] transition-all flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">code</span>
                <span>Código en GitHub</span>
              </a>
            )}
          </div>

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
