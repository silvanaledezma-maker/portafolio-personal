import { useState, useEffect } from 'react';
import { Project } from './types';
import {
  fetchProjects,
  incrementProjectViews,
  getSavedSession,
  clearSession,
} from './lib/supabase';

// Components
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

// Modals & Admin
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ResumeModal } from './components/ResumeModal';
import { AdminLoginModal } from './components/admin/AdminLoginModal';
import { AdminDashboard } from './components/admin/AdminDashboard';

export default function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Modals state
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);

  // Auth & View mode
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [currentView, setCurrentView] = useState<'public' | 'admin'>('public');

  // Load Projects & Session on Mount
  useEffect(() => {
    loadProjectsData();

    // Check saved session
    const session = getSavedSession();
    if (session && session.isAuthenticated) {
      setIsAdminLoggedIn(true);
      setUserEmail(session.email || 'admin@silvanaledezma.tech');
    }
  }, []);

  const loadProjectsData = async () => {
    const data = await fetchProjects();
    setProjects(data);
  };

  // Handle selecting a project to view modal
  const handleSelectProject = async (proj: Project) => {
    setSelectedProject(proj);
    // Increment views
    const newViews = await incrementProjectViews(proj.id);
    setProjects((prev) =>
      prev.map((p) => (p.id === proj.id ? { ...p, views: newViews } : p))
    );
  };

  // Handle Admin Access Click
  const handleOpenAdmin = () => {
    if (isAdminLoggedIn) {
      setCurrentView('admin');
    } else {
      setIsAdminLoginOpen(true);
    }
  };

  // Handle successful login
  const handleLoginSuccess = (email: string) => {
    setIsAdminLoggedIn(true);
    setUserEmail(email);
    setIsAdminLoginOpen(false);
    setCurrentView('admin');
  };

  // Handle logout
  const handleLogout = () => {
    clearSession();
    setIsAdminLoggedIn(false);
    setUserEmail('');
    setCurrentView('public');
  };

  // If Admin View is active
  if (currentView === 'admin') {
    return (
      <AdminDashboard
        projects={projects}
        userEmail={userEmail}
        onLogout={handleLogout}
        onRefreshProjects={loadProjectsData}
        onCloseAdminView={() => setCurrentView('public')}
      />
    );
  }

  // Public View
  return (
    <div className="min-h-screen bg-[#051424] text-[#d4e4fa] font-sans antialiased selection:bg-[#00e5ff] selection:text-[#00363d] relative">
      {/* Sticky Navigation Bar */}
      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenAdmin={handleOpenAdmin}
        isAdminLoggedIn={isAdminLoggedIn}
      />

      {/* Main Public Sections */}
      <main>
        <HeroSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection
          projects={projects.filter((p) => p.status === 'Publicado')}
          onSelectProject={handleSelectProject}
        />
        <AboutSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenAdmin={handleOpenAdmin} />

      {/* Modals */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}
