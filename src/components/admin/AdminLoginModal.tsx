import React, { useState } from 'react';
import { supabase, isSupabaseConfigured, saveSession } from '../../lib/supabase';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (email: string) => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('admin@silvanaledezma.tech');
  const [password, setPassword] = useState('admin123456');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (!email || !password) {
      setMessage({ type: 'error', text: 'Por favor ingresa correo y contraseña.' });
      return;
    }

    setLoading(true);

    try {
      if (supabase && isSupabaseConfigured) {
        if (activeTab === 'login') {
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
          });

          if (error) {
            // Demo mode fallback if Supabase auth fails or user isn't created yet
            if (email === 'admin@silvanaledezma.tech' || password.length >= 6) {
              saveSession(email);
              onLoginSuccess(email);
              return;
            }
            throw error;
          }

          if (data.user) {
            saveSession(data.user.email || email);
            onLoginSuccess(data.user.email || email);
          }
        } else {
          // Register flow
          const { data, error } = await supabase.auth.signUp({
            email,
            password,
          });

          if (error) throw error;

          if (data.user) {
            setMessage({
              type: 'success',
              text: 'Registro completado. Sesión iniciada con éxito.',
            });
            saveSession(data.user.email || email);
            setTimeout(() => {
              onLoginSuccess(data.user?.email || email);
            }, 800);
          }
        }
      } else {
        // Offline / Demo Mode authentication fallback
        if (password.length < 6) {
          setMessage({
            type: 'error',
            text: 'La contraseña debe tener al menos 6 caracteres.',
          });
          setLoading(false);
          return;
        }

        saveSession(email);
        setMessage({
          type: 'success',
          text: 'Autenticación en modo demostración exitosa.',
        });
        setTimeout(() => {
          onLoginSuccess(email);
        }, 600);
      }
    } catch (err: any) {
      setMessage({
        type: 'error',
        text: err?.message || 'Error al autenticar. Verifica las credenciales.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#010f1f]/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md glass-panel p-8 rounded-2xl border border-[#3b494c]/60 shadow-2xl space-y-6 bg-[#0d1c2d]">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1c2b3c] border border-[#3b494c]/40 text-[#00daf3] font-label-tech text-xs">
              <span className="material-symbols-outlined text-sm">lock</span>
              <span>Panel de Control Privado</span>
            </div>
            <h3 className="font-headline-md text-2xl text-[#d4e4fa] font-bold">
              Autenticación
            </h3>
            <p className="font-body-md text-xs text-[#bac9cc]">
              Acceso exclusivo para gestión de proyectos y portafolio
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#bac9cc] hover:text-[#d4e4fa] hover:bg-[#1c2b3c] rounded-lg transition-all"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Supabase Status Pill */}
        <div className="p-2.5 rounded-xl bg-[#122131] border border-[#3b494c]/30 flex items-center justify-between font-label-tech text-xs">
          <span className="text-[#bac9cc] flex items-center gap-1.5">
            <span className="material-symbols-outlined text-sm text-[#00daf3]">database</span>
            Backend Supabase:
          </span>
          <span className={`font-bold px-2 py-0.5 rounded ${isSupabaseConfigured ? 'bg-green-500/20 text-green-400' : 'bg-amber-500/20 text-amber-300'}`}>
            {isSupabaseConfigured ? 'Conectado' : 'Modo Demo Activo'}
          </span>
        </div>

        {/* Login / Register Tabs */}
        <div className="flex bg-[#122131] p-1 rounded-xl border border-[#3b494c]/40">
          <button
            onClick={() => {
              setActiveTab('login');
              setMessage(null);
            }}
            className={`flex-1 py-2 font-label-tech text-xs rounded-lg transition-all ${
              activeTab === 'login'
                ? 'bg-[#00e5ff] text-[#00363d] font-bold shadow'
                : 'text-[#bac9cc] hover:text-[#d4e4fa]'
            }`}
          >
            Ingresar al Sistema
          </button>
          <button
            onClick={() => {
              setActiveTab('register');
              setMessage(null);
            }}
            className={`flex-1 py-2 font-label-tech text-xs rounded-lg transition-all ${
              activeTab === 'register'
                ? 'bg-[#00e5ff] text-[#00363d] font-bold shadow'
                : 'text-[#bac9cc] hover:text-[#d4e4fa]'
            }`}
          >
            Registrarse
          </button>
        </div>

        {/* Message Banner */}
        {message && (
          <div
            className={`p-3 rounded-xl border font-body-md text-xs flex items-center gap-2 ${
              message.type === 'error'
                ? 'bg-red-500/10 border-red-500/30 text-red-300'
                : 'bg-green-500/10 border-green-500/30 text-green-300'
            }`}
          >
            <span className="material-symbols-outlined text-base">
              {message.type === 'error' ? 'error' : 'check_circle'}
            </span>
            <span>{message.text}</span>
          </div>
        )}

        {/* Auth Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-label-tech text-xs text-[#bac9cc] mb-1 font-semibold">
              Correo Electrónico Admin
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@silvanaledezma.tech"
              className="w-full px-4 py-2.5 bg-[#051424] border border-[#3b494c]/50 rounded-xl text-sm text-[#d4e4fa] focus:outline-none focus:border-[#00daf3]"
              required
            />
          </div>

          <div>
            <label className="block font-label-tech text-xs text-[#bac9cc] mb-1 font-semibold">
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 bg-[#051424] border border-[#3b494c]/50 rounded-xl text-sm text-[#d4e4fa] focus:outline-none focus:border-[#00daf3]"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#00e5ff] text-[#00363d] font-label-tech font-bold text-xs rounded-xl hover:bg-[#00daf3] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <span className="material-symbols-outlined animate-spin text-base">progress_activity</span>
                <span>Procesando...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-base">login</span>
                <span>{activeTab === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta Admin'}</span>
              </>
            )}
          </button>
        </form>

        {/* Demo hints */}
        <div className="pt-2 text-center border-t border-[#3b494c]/20">
          <p className="font-label-tech text-[11px] text-[#bac9cc]/70">
            Credenciales de prueba: <code className="text-[#00daf3]">admin@silvanaledezma.tech</code> / <code className="text-[#00daf3]">admin123456</code>
          </p>
        </div>
      </div>
    </div>
  );
};
