/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js';
import { Project, ContactMessage } from '../types';
import { INITIAL_PROJECTS } from '../data/initialData';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Local Storage keys for offline/demo fallback persistence
const LOCAL_STORAGE_PROJECTS_KEY = 'silvana_portfolio_projects_v1';
const LOCAL_STORAGE_CONTACTS_KEY = 'silvana_portfolio_contacts_v1';
const LOCAL_STORAGE_AUTH_KEY = 'silvana_portfolio_auth_v1';

// Initialize local storage if empty
export function getInitialProjects(): Project[] {
  const stored = localStorage.getItem(LOCAL_STORAGE_PROJECTS_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      // Fallback if parsing fails
    }
  }
  localStorage.setItem(LOCAL_STORAGE_PROJECTS_KEY, JSON.stringify(INITIAL_PROJECTS));
  return INITIAL_PROJECTS;
}

// Fetch all projects (from Supabase or Local Storage)
export async function fetchProjects(): Promise<Project[]> {
  if (supabase && isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (!error && data && data.length > 0) {
        return data as Project[];
      }
    } catch (err) {
      console.warn('Supabase fetch projects error, falling back to local storage:', err);
    }
  }
  return getInitialProjects();
}

// Save or Update a Project
export async function saveProject(project: Partial<Project> & { title: string }): Promise<Project> {
  const currentProjects = getInitialProjects();
  const now = new Date().toISOString().split('T')[0];

  let savedProject: Project;

  if (project.id) {
    // Update existing
    const index = currentProjects.findIndex((p) => p.id === project.id);
    if (index !== -1) {
      savedProject = {
        ...currentProjects[index],
        ...project,
      } as Project;
      currentProjects[index] = savedProject;
    } else {
      savedProject = {
        id: `proj-${Date.now()}`,
        title: project.title,
        description: project.description || '',
        category: project.category || 'Fullstack Systems',
        tags: project.tags || ['React', 'Tailwind CSS'],
        image_url: project.image_url || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
        live_url: project.live_url || '',
        github_url: project.github_url || '',
        featured: project.featured || false,
        status: project.status || 'Publicado',
        views: project.views || 0,
        created_at: now
      };
      currentProjects.unshift(savedProject);
    }
  } else {
    // Create new
    savedProject = {
      id: `proj-${Date.now()}`,
      title: project.title,
      description: project.description || '',
      category: project.category || 'Fullstack Systems',
      tags: project.tags || ['React', 'Tailwind CSS'],
      image_url: project.image_url || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
      live_url: project.live_url || '',
      github_url: project.github_url || '',
      featured: project.featured || false,
      status: project.status || 'Publicado',
      views: 0,
      created_at: now
    };
    currentProjects.unshift(savedProject);
  }

  // Update local storage
  localStorage.setItem(LOCAL_STORAGE_PROJECTS_KEY, JSON.stringify(currentProjects));

  // Sync to Supabase if configured
  if (supabase && isSupabaseConfigured) {
    try {
      await supabase.from('projects').upsert([savedProject]);
    } catch (e) {
      console.warn('Could not sync project to Supabase:', e);
    }
  }

  return savedProject;
}

// Delete a Project
export async function deleteProjectById(id: string): Promise<boolean> {
  const current = getInitialProjects();
  const updated = current.filter((p) => p.id !== id);
  localStorage.setItem(LOCAL_STORAGE_PROJECTS_KEY, JSON.stringify(updated));

  if (supabase && isSupabaseConfigured) {
    try {
      await supabase.from('projects').delete().eq('id', id);
    } catch (e) {
      console.warn('Could not delete project from Supabase:', e);
    }
  }

  return true;
}

// Increment project view count
export async function incrementProjectViews(id: string): Promise<number> {
  const current = getInitialProjects();
  const project = current.find((p) => p.id === id);
  if (project) {
    project.views = (project.views || 0) + 1;
    localStorage.setItem(LOCAL_STORAGE_PROJECTS_KEY, JSON.stringify(current));
    return project.views;
  }
  return 0;
}

// Save contact form submission
export async function saveContactMessage(msg: Omit<ContactMessage, 'id' | 'created_at'>): Promise<boolean> {
  const newMsg: ContactMessage = {
    id: `msg-${Date.now()}`,
    ...msg,
    created_at: new Date().toISOString()
  };

  const stored = localStorage.getItem(LOCAL_STORAGE_CONTACTS_KEY);
  const contacts: ContactMessage[] = stored ? JSON.parse(stored) : [];
  contacts.unshift(newMsg);
  localStorage.setItem(LOCAL_STORAGE_CONTACTS_KEY, JSON.stringify(contacts));

  if (supabase && isSupabaseConfigured) {
    try {
      await supabase.from('contact_messages').insert([newMsg]);
    } catch (e) {
      console.warn('Could not save contact message to Supabase:', e);
    }
  }

  return true;
}

// Local Session helpers
export function getSavedSession() {
  const sessionData = localStorage.getItem(LOCAL_STORAGE_AUTH_KEY);
  if (sessionData) {
    try {
      return JSON.parse(sessionData);
    } catch {
      return null;
    }
  }
  return null;
}

export function saveSession(email: string) {
  const session = { email, isAuthenticated: true, role: 'admin' };
  localStorage.setItem(LOCAL_STORAGE_AUTH_KEY, JSON.stringify(session));
  return session;
}

export function clearSession() {
  localStorage.removeItem(LOCAL_STORAGE_AUTH_KEY);
}
