import React, { useState } from 'react';
import { Project } from '../types';

interface ProjectsSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  onSelectProject,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    'Todos',
    'Fullstack Systems',
    'Frontend Architecture',
    'AI & Data Engineering',
    'Mobile & Web Systems'
  ];

  const filteredProjects = projects.filter((project) => {
    // Category filter
    const matchesCategory =
      selectedCategory === 'Todos' || project.category === selectedCategory;

    // Search query filter
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.tags.some((tag) => tag.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="proyectos" className="py-24 px-6 relative bg-[#051424]">
      <div className="max-w-[1280px] mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <span className="font-label-tech text-xs text-[#00daf3] tracking-widest uppercase mb-2 block font-semibold">
              PORTAFOLIO DE PROYECTOS
            </span>
            <h2 className="font-headline-lg text-[#d4e4fa]">
              Proyectos Destacados
            </h2>
            <p className="font-body-md text-[#bac9cc] max-w-xl mt-2">
              Explora una selección de mis desarrollos recientes. Cada proyecto incluye detalles de arquitectura, tecnologías utilizadas y enlaces de demostración.
            </p>
          </div>

          {/* Search bar */}
          <div className="w-full md:w-auto relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#bac9cc]">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por tecnología o título..."
              className="w-full md:w-72 pl-10 pr-4 py-2.5 bg-[#122131] border border-[#3b494c]/50 rounded-xl text-sm text-[#d4e4fa] placeholder-[#bac9cc]/60 focus:outline-none focus:border-[#00daf3] transition-all"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 pt-2 border-b border-[#3b494c]/20 pb-4">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`font-label-tech text-xs px-4 py-2 rounded-lg transition-all ${
                  isActive
                    ? 'bg-[#00e5ff] text-[#00363d] font-bold shadow-[0_0_12px_rgba(0,229,255,0.3)]'
                    : 'bg-[#122131] text-[#bac9cc] border border-[#3b494c]/40 hover:text-[#d4e4fa] hover:border-[#00daf3]/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="glass-panel p-12 text-center rounded-2xl border border-[#3b494c]/30 my-8">
            <span className="material-symbols-outlined text-4xl text-[#bac9cc] mb-3">folder_off</span>
            <h3 className="font-headline-md text-lg text-[#d4e4fa]">No se encontraron proyectos</h3>
            <p className="font-body-md text-sm text-[#bac9cc] mt-1">
              Prueba cambiando la búsqueda o seleccionando otra categoría.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="glass-card rounded-2xl overflow-hidden border border-[#3b494c]/30 flex flex-col justify-between group hover:-translate-y-1.5 transition-all duration-300 shadow-xl"
              >
                {/* Image & Badge Container */}
                <div className="relative h-52 overflow-hidden bg-[#0d1c2d]">
                  <img
                    src={project.image_url}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#051424] via-transparent to-transparent opacity-80"></div>

                  <span className="absolute top-3 left-3 font-label-tech text-[11px] text-[#00daf3] bg-[#051424]/85 backdrop-blur-md px-3 py-1 rounded-full border border-[#00daf3]/30 font-semibold">
                    {project.category}
                  </span>

                  {project.featured && (
                    <span className="absolute top-3 right-3 font-label-tech text-[10px] text-[#00363d] bg-[#00e5ff] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-md">
                      <span className="material-symbols-outlined text-xs">star</span>
                      Destacado
                    </span>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-headline-md text-xl text-[#d4e4fa] group-hover:text-[#00daf3] transition-colors mb-2">
                      {project.title}
                    </h3>
                    <p className="font-body-md text-sm text-[#bac9cc] line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="font-label-tech text-[11px] text-[#c3f5ff] bg-[#122131] px-2.5 py-1 rounded-md border border-[#3b494c]/40"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="px-6 py-4 bg-[#0d1c2d]/70 border-t border-[#3b494c]/20 flex items-center justify-between">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="font-label-tech text-xs text-[#00daf3] hover:text-[#c3f5ff] font-bold flex items-center gap-1 transition-colors"
                  >
                    <span>Ver Detalles</span>
                    <span className="material-symbols-outlined text-sm">visibility</span>
                  </button>

                  <div className="flex items-center gap-3">
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#bac9cc] hover:text-[#00daf3] transition-colors"
                        title="Ver Código en GitHub"
                      >
                        <span className="material-symbols-outlined text-xl">code</span>
                      </a>
                    )}
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#bac9cc] hover:text-[#00daf3] transition-colors"
                        title="Ver Sitio en Vivo"
                      >
                        <span className="material-symbols-outlined text-xl">open_in_new</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
