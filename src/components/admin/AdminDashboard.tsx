import React, { useState } from 'react';
import { Project } from '../../types';
import { saveProject, deleteProjectById, isSupabaseConfigured } from '../../lib/supabase';

interface AdminDashboardProps {
  projects: Project[];
  userEmail: string;
  onLogout: () => void;
  onRefreshProjects: () => void;
  onCloseAdminView: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  projects,
  userEmail,
  onLogout,
  onRefreshProjects,
  onCloseAdminView,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('Todos');

  // Modal States
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);

  // Deletion Modal State
  const [deletingProjectId, setDeletingProjectId] = useState<string | null>(null);

  // Form Field States
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState('Fullstack Systems');
  const [formDescription, setFormDescription] = useState('');
  const [formTags, setFormTags] = useState('');
  const [formImageUrl, setFormImageUrl] = useState('');
  const [formLiveUrl, setFormLiveUrl] = useState('');
  const [formGithubUrl, setFormGithubUrl] = useState('');
  const [formStatus, setFormStatus] = useState<'Publicado' | 'Borrador'>('Publicado');
  const [formFeatured, setFormFeatured] = useState(false);

  const [saving, setSaving] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Total metrics
  const totalProjects = projects.length;
  const publishedCount = projects.filter((p) => p.status === 'Publicado').length;
  const totalViews = projects.reduce((acc, p) => acc + (p.views || 0), 0);

  // Filter projects for table
  const filteredProjects = projects.filter((p) => {
    const matchesCategory =
      selectedCategoryFilter === 'Todos' || p.category === selectedCategoryFilter;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  // Open Editor for Creating New
  const handleOpenCreateModal = () => {
    setEditingProject(null);
    setFormTitle('');
    setFormCategory('Fullstack Systems');
    setFormDescription('');
    setFormTags('React, Tailwind CSS, Supabase');
    setFormImageUrl('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop');
    setFormLiveUrl('');
    setFormGithubUrl('');
    setFormStatus('Publicado');
    setFormFeatured(false);
    setIsEditorOpen(true);
    setFeedbackMsg(null);
  };

  // Open Editor for Editing Existing
  const handleOpenEditModal = (proj: Project) => {
    setEditingProject(proj);
    setFormTitle(proj.title);
    setFormCategory(proj.category);
    setFormDescription(proj.description);
    setFormTags(proj.tags.join(', '));
    setFormImageUrl(proj.image_url);
    setFormLiveUrl(proj.live_url || '');
    setFormGithubUrl(proj.github_url || '');
    setFormStatus(proj.status);
    setFormFeatured(Boolean(proj.featured));
    setIsEditorOpen(true);
    setFeedbackMsg(null);
  };

  // Save Project Handler
  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formDescription.trim()) {
      setFeedbackMsg({ type: 'error', text: 'Por favor completa el título y la descripción.' });
      return;
    }

    setSaving(true);
    setFeedbackMsg(null);

    const tagsArray = formTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    try {
      await saveProject({
        id: editingProject?.id,
        title: formTitle,
        category: formCategory,
        description: formDescription,
        tags: tagsArray.length > 0 ? tagsArray : ['React', 'TypeScript'],
        image_url: formImageUrl || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
        live_url: formLiveUrl,
        github_url: formGithubUrl,
        status: formStatus,
        featured: formFeatured,
        views: editingProject?.views || 0,
      });

      setFeedbackMsg({
        type: 'success',
        text: editingProject ? 'Proyecto actualizado con éxito.' : 'Nuevo proyecto creado exitosamente.',
      });

      onRefreshProjects();

      setTimeout(() => {
        setIsEditorOpen(false);
      }, 700);
    } catch (err: any) {
      setFeedbackMsg({
        type: 'error',
        text: 'Error guardando el proyecto. Inténtalo de nuevo.',
      });
    } finally {
      setSaving(false);
    }
  };

  // Delete Project Handler
  const confirmDelete = async () => {
    if (!deletingProjectId) return;
    try {
      await deleteProjectById(deletingProjectId);
      onRefreshProjects();
    } catch (err) {
      console.error('Error al eliminar proyecto:', err);
    } finally {
      setDeletingProjectId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#051424] text-[#d4e4fa] pb-20">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 bg-[#0d1c2d]/90 backdrop-blur-xl border-b border-[#3b494c]/40 px-6 py-4">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#00e5ff]/20 border border-[#00e5ff]/40 flex items-center justify-center text-[#00daf3]">
              <span className="material-symbols-outlined text-xl">admin_panel_settings</span>
            </div>
            <div>
              <h1 className="font-headline-md text-lg text-[#d4e4fa] font-bold">
                Panel de Administración
              </h1>
              <p className="font-label-tech text-xs text-[#bac9cc]">
                Silvana Ledezma dev &bull; Control de Proyectos
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-label-tech text-xs text-[#00daf3] bg-[#122131] border border-[#3b494c]/40 px-3 py-1.5 rounded-lg hidden sm:inline-block">
              {userEmail}
            </span>

            <button
              onClick={onCloseAdminView}
              className="px-4 py-2 rounded-lg font-label-tech text-xs bg-[#1c2b3c] border border-[#3b494c] text-[#d4e4fa] hover:border-[#00daf3] transition-all flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm">visibility</span>
              <span>Ver Portafolio Público</span>
            </button>

            <button
              onClick={onLogout}
              className="px-4 py-2 rounded-lg font-label-tech text-xs bg-red-500/10 border border-red-500/30 text-red-300 hover:bg-red-500/20 transition-all flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm">logout</span>
              <span>Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Dashboard Body */}
      <main className="max-w-[1280px] mx-auto px-6 pt-8 space-y-8">
        {/* Bento Grid Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-card p-6 rounded-2xl border border-[#3b494c]/30 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#00e5ff]/10 text-[#00daf3] flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">folder</span>
            </div>
            <div>
              <p className="font-label-tech text-xs text-[#bac9cc]">Total Proyectos</p>
              <p className="font-headline-lg text-2xl font-bold text-[#d4e4fa]">
                {totalProjects} <span className="text-xs font-label-tech text-green-400 font-normal">({publishedCount} publicados)</span>
              </p>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-[#3b494c]/30 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#c0c1ff]/10 text-[#c0c1ff] flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">visibility</span>
            </div>
            <div>
              <p className="font-label-tech text-xs text-[#bac9cc]">Vistas Acumuladas</p>
              <p className="font-headline-lg text-2xl font-bold text-[#d4e4fa]">{totalViews}</p>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-[#3b494c]/30 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/10 text-green-400 flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">dns</span>
            </div>
            <div>
              <p className="font-label-tech text-xs text-[#bac9cc]">Estado del Servidor</p>
              <p className="font-headline-lg text-sm font-bold text-green-400 flex items-center gap-1 mt-1">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-ping"></span>
                99.9% Uptime (Cloud Run)
              </p>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-[#3b494c]/30 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#00daf3]/10 text-[#00daf3] flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">database</span>
            </div>
            <div>
              <p className="font-label-tech text-xs text-[#bac9cc]">Bases de Datos</p>
              <p className="font-headline-lg text-sm font-bold text-[#d4e4fa] mt-1">
                {isSupabaseConfigured ? 'Supabase Activo' : 'Sincronización Local'}
              </p>
            </div>
          </div>
        </div>

        {/* Project Table Actions Bar */}
        <div className="glass-panel p-6 rounded-2xl border border-[#3b494c]/40 space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h2 className="font-headline-md text-xl text-[#d4e4fa] font-bold">
                Gestión de Proyectos
              </h2>
              <p className="font-body-md text-xs text-[#bac9cc]">
                Añade, edita o elimina los proyectos visibles en tu portafolio personal.
              </p>
            </div>

            <button
              onClick={handleOpenCreateModal}
              className="px-6 py-3 bg-[#00e5ff] text-[#00363d] font-label-tech font-bold text-xs rounded-xl hover:bg-[#00daf3] transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(0,229,255,0.25)]"
            >
              <span className="material-symbols-outlined text-base">add</span>
              <span>Nuevo Proyecto</span>
            </button>
          </div>

          {/* Search & Category Filter Controls */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2 border-t border-[#3b494c]/20">
            <div className="relative flex-1">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#bac9cc]">
                search
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filtrar por nombre o etiqueta..."
                className="w-full pl-10 pr-4 py-2 bg-[#051424] border border-[#3b494c]/50 rounded-xl text-xs text-[#d4e4fa] placeholder-[#bac9cc]/50 focus:outline-none focus:border-[#00daf3]"
              />
            </div>

            <select
              value={selectedCategoryFilter}
              onChange={(e) => setSelectedCategoryFilter(e.target.value)}
              className="px-4 py-2 bg-[#051424] border border-[#3b494c]/50 rounded-xl text-xs text-[#d4e4fa] focus:outline-none focus:border-[#00daf3]"
            >
              <option value="Todos">Todas las categorías</option>
              <option value="Fullstack Systems">Fullstack Systems</option>
              <option value="Frontend Architecture">Frontend Architecture</option>
              <option value="AI & Data Engineering">AI & Data Engineering</option>
              <option value="Mobile & Web Systems">Mobile & Web Systems</option>
            </select>
          </div>

          {/* Projects Table */}
          <div className="overflow-x-auto rounded-xl border border-[#3b494c]/30">
            <table className="w-full text-left font-body-md text-sm">
              <thead className="bg-[#0d1c2d] font-label-tech text-xs text-[#bac9cc] uppercase border-b border-[#3b494c]/30">
                <tr>
                  <th className="py-3 px-4">Proyecto</th>
                  <th className="py-3 px-4">Categoría</th>
                  <th className="py-3 px-4">Tecnologías</th>
                  <th className="py-3 px-4">Estado</th>
                  <th className="py-3 px-4 text-center">Vistas</th>
                  <th className="py-3 px-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#3b494c]/20 bg-[#122131]/40">
                {filteredProjects.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-[#bac9cc] font-label-tech text-xs">
                      No hay proyectos registrados que coincidan con la búsqueda.
                    </td>
                  </tr>
                ) : (
                  filteredProjects.map((proj) => (
                    <tr key={proj.id} className="hover:bg-[#1c2b3c]/50 transition-colors">
                      {/* Project Title & Image */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={proj.image_url}
                            alt={proj.title}
                            className="w-12 h-12 rounded-lg object-cover bg-[#0d1c2d] border border-[#3b494c]/30 shrink-0"
                          />
                          <div>
                            <p className="font-bold text-[#d4e4fa] text-sm">{proj.title}</p>
                            {proj.featured && (
                              <span className="font-label-tech text-[10px] text-[#00e5ff]">
                                &bull; Destacado
                              </span>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-3 px-4 font-label-tech text-xs text-[#bac9cc]">
                        {proj.category}
                      </td>

                      {/* Tech Tags */}
                      <td className="py-3 px-4">
                        <div className="flex flex-wrap gap-1">
                          {proj.tags.slice(0, 3).map((tag, idx) => (
                            <span
                              key={idx}
                              className="font-label-tech text-[10px] bg-[#0d1c2d] text-[#00daf3] px-2 py-0.5 rounded border border-[#3b494c]/30"
                            >
                              {tag}
                            </span>
                          ))}
                          {proj.tags.length > 3 && (
                            <span className="font-label-tech text-[10px] text-[#bac9cc]">
                              +{proj.tags.length - 3}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3 px-4">
                        <span
                          className={`font-label-tech text-[11px] px-2.5 py-1 rounded-full font-bold ${
                            proj.status === 'Publicado'
                              ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                              : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          }`}
                        >
                          {proj.status}
                        </span>
                      </td>

                      {/* Views */}
                      <td className="py-3 px-4 text-center font-mono text-xs text-[#bac9cc]">
                        {proj.views}
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleOpenEditModal(proj)}
                            className="p-1.5 rounded-lg bg-[#1c2b3c] text-[#00daf3] hover:bg-[#00daf3] hover:text-[#00363d] transition-all"
                            title="Editar Proyecto"
                          >
                            <span className="material-symbols-outlined text-sm">edit</span>
                          </button>

                          <button
                            onClick={() => setDeletingProjectId(proj.id)}
                            className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all"
                            title="Eliminar Proyecto"
                          >
                            <span className="material-symbols-outlined text-sm">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* CREATE / EDIT PROJECT MODAL */}
      {isEditorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#010f1f]/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl glass-panel rounded-2xl border border-[#3b494c]/60 overflow-hidden shadow-2xl bg-[#0d1c2d] max-h-[90vh] flex flex-col">
            <div className="p-6 border-b border-[#3b494c]/30 flex justify-between items-center">
              <h3 className="font-headline-md text-xl text-[#d4e4fa] font-bold">
                {editingProject ? 'Editar Proyecto' : 'Crear Nuevo Proyecto'}
              </h3>
              <button
                onClick={() => setIsEditorOpen(false)}
                className="p-1 text-[#bac9cc] hover:text-[#d4e4fa]"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="p-6 overflow-y-auto space-y-4">
              {feedbackMsg && (
                <div
                  className={`p-3 rounded-xl border text-xs font-body-md ${
                    feedbackMsg.type === 'error'
                      ? 'bg-red-500/10 border-red-500/30 text-red-300'
                      : 'bg-green-500/10 border-green-500/30 text-green-300'
                  }`}
                >
                  {feedbackMsg.text}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-label-tech text-xs text-[#bac9cc] mb-1 font-semibold">
                    Título del Proyecto *
                  </label>
                  <input
                    type="text"
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="Ej. Sistema E-commerce Enterprise"
                    className="w-full px-3.5 py-2.5 bg-[#051424] border border-[#3b494c]/50 rounded-xl text-sm text-[#d4e4fa] focus:outline-none focus:border-[#00daf3]"
                    required
                  />
                </div>

                <div>
                  <label className="block font-label-tech text-xs text-[#bac9cc] mb-1 font-semibold">
                    Categoría
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#051424] border border-[#3b494c]/50 rounded-xl text-sm text-[#d4e4fa] focus:outline-none focus:border-[#00daf3]"
                  >
                    <option value="Fullstack Systems">Fullstack Systems</option>
                    <option value="Frontend Architecture">Frontend Architecture</option>
                    <option value="AI & Data Engineering">AI & Data Engineering</option>
                    <option value="Mobile & Web Systems">Mobile & Web Systems</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-label-tech text-xs text-[#bac9cc] mb-1 font-semibold">
                  Descripción Corta *
                </label>
                <textarea
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Describe las características principales del proyecto..."
                  className="w-full px-3.5 py-2.5 bg-[#051424] border border-[#3b494c]/50 rounded-xl text-sm text-[#d4e4fa] focus:outline-none focus:border-[#00daf3] resize-none"
                  required
                ></textarea>
              </div>

              <div>
                <label className="block font-label-tech text-xs text-[#bac9cc] mb-1 font-semibold">
                  Tecnologías (separadas por coma)
                </label>
                <input
                  type="text"
                  value={formTags}
                  onChange={(e) => setFormTags(e.target.value)}
                  placeholder="React, Supabase, Tailwind CSS, TypeScript"
                  className="w-full px-3.5 py-2.5 bg-[#051424] border border-[#3b494c]/50 rounded-xl text-sm text-[#d4e4fa] focus:outline-none focus:border-[#00daf3]"
                />
              </div>

              <div>
                <label className="block font-label-tech text-xs text-[#bac9cc] mb-1 font-semibold">
                  URL de la Imagen (Unsplash u otra)
                </label>
                <input
                  type="url"
                  value={formImageUrl}
                  onChange={(e) => setFormImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full px-3.5 py-2.5 bg-[#051424] border border-[#3b494c]/50 rounded-xl text-sm text-[#d4e4fa] focus:outline-none focus:border-[#00daf3]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-label-tech text-xs text-[#bac9cc] mb-1 font-semibold">
                    URL Sitio en Vivo
                  </label>
                  <input
                    type="url"
                    value={formLiveUrl}
                    onChange={(e) => setFormLiveUrl(e.target.value)}
                    placeholder="https://mi-proyecto.com"
                    className="w-full px-3.5 py-2.5 bg-[#051424] border border-[#3b494c]/50 rounded-xl text-sm text-[#d4e4fa] focus:outline-none focus:border-[#00daf3]"
                  />
                </div>

                <div>
                  <label className="block font-label-tech text-xs text-[#bac9cc] mb-1 font-semibold">
                    URL de GitHub
                  </label>
                  <input
                    type="url"
                    value={formGithubUrl}
                    onChange={(e) => setFormGithubUrl(e.target.value)}
                    placeholder="https://github.com/..."
                    className="w-full px-3.5 py-2.5 bg-[#051424] border border-[#3b494c]/50 rounded-xl text-sm text-[#d4e4fa] focus:outline-none focus:border-[#00daf3]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={formFeatured}
                    onChange={(e) => setFormFeatured(e.target.checked)}
                    className="w-4 h-4 accent-[#00e5ff] rounded"
                  />
                  <label htmlFor="featured" className="font-label-tech text-xs text-[#d4e4fa]">
                    Marcar como Proyecto Destacado
                  </label>
                </div>

                <div className="flex items-center gap-2">
                  <label className="font-label-tech text-xs text-[#bac9cc]">Estado:</label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as any)}
                    className="px-3 py-1 bg-[#051424] border border-[#3b494c]/50 rounded-lg text-xs text-[#d4e4fa]"
                  >
                    <option value="Publicado">Publicado</option>
                    <option value="Borrador">Borrador</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-[#3b494c]/30 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditorOpen(false)}
                  className="px-5 py-2.5 bg-[#1c2b3c] text-[#bac9cc] font-label-tech text-xs rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 bg-[#00e5ff] text-[#00363d] font-label-tech font-bold text-xs rounded-xl hover:bg-[#00daf3] transition-all flex items-center gap-2"
                >
                  {saving ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-base">progress_activity</span>
                      <span>Guardando...</span>
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-base">save</span>
                      <span>Guardar Proyecto</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CONFIRM DELETE MODAL (Visual DOM feedback, no window.confirm!) */}
      {deletingProjectId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#010f1f]/85 backdrop-blur-md animate-in fade-in duration-150">
          <div className="relative w-full max-w-md glass-panel p-6 rounded-2xl border border-red-500/40 bg-[#0d1c2d] space-y-4">
            <div className="flex items-center gap-3 text-red-400">
              <span className="material-symbols-outlined text-3xl">warning</span>
              <h3 className="font-headline-md text-lg text-[#d4e4fa] font-bold">
                ¿Eliminar Proyecto?
              </h3>
            </div>
            <p className="font-body-md text-xs text-[#bac9cc]">
              Esta acción eliminará el proyecto de la base de datos y ya no se mostrará en la vista pública. ¿Estás seguro?
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setDeletingProjectId(null)}
                className="px-4 py-2 bg-[#1c2b3c] text-[#bac9cc] font-label-tech text-xs rounded-xl"
              >
                Cancelar
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-500 text-white font-label-tech font-bold text-xs rounded-xl hover:bg-red-600 transition-all"
              >
                Sí, Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
