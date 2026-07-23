import React, { useState } from 'react';
import { saveContactMessage } from '../lib/supabase';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Por favor completa todos los campos requeridos (*).');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      await saveContactMessage({
        name: formData.name,
        email: formData.email,
        subject: formData.subject || 'Consulta desde Portafolio',
        message: formData.message
      });

      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setErrorMessage('Hubo un inconveniente enviando el mensaje. Inténtalo nuevamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="py-24 px-6 relative bg-[#051424]">
      <div className="max-w-[1280px] mx-auto space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="font-label-tech text-xs text-[#00daf3] tracking-widest uppercase font-semibold">
            CONTACTO
          </span>
          <h2 className="font-headline-lg text-[#d4e4fa]">
            ¿Tienes un proyecto en mente?
          </h2>
          <p className="font-body-md text-[#bac9cc]">
            Estoy disponible para nuevas oportunidades laborales, consultorías y proyectos freelance. Envíame un mensaje y te responderé en breve.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-6 rounded-2xl border border-[#3b494c]/30 space-y-6">
              <h3 className="font-headline-md text-xl text-[#d4e4fa] font-semibold border-b border-[#3b494c]/30 pb-3">
                Información de Contacto
              </h3>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3 rounded-xl bg-[#122131]/60">
                  <div className="w-10 h-10 rounded-lg bg-[#00e5ff]/10 flex items-center justify-center text-[#00daf3]">
                    <span className="material-symbols-outlined">mail</span>
                  </div>
                  <div>
                    <p className="font-label-tech text-xs text-[#bac9cc]">Correo Electrónico</p>
                    <a
                      href="mailto:contacto@silvanaledezma.tech"
                      className="font-body-md text-sm text-[#d4e4fa] hover:text-[#00daf3] transition-colors font-semibold"
                    >
                      contacto@silvanaledezma.tech
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3 rounded-xl bg-[#122131]/60">
                  <div className="w-10 h-10 rounded-lg bg-[#00e5ff]/10 flex items-center justify-center text-[#00daf3]">
                    <span className="material-symbols-outlined">location_on</span>
                  </div>
                  <div>
                    <p className="font-label-tech text-xs text-[#bac9cc]">Ubicación & Modalidad</p>
                    <p className="font-body-md text-sm text-[#d4e4fa] font-semibold">
                      Remoto / Disponibilidad Global
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3 rounded-xl bg-[#122131]/60">
                  <div className="w-10 h-10 rounded-lg bg-[#00e5ff]/10 flex items-center justify-center text-[#00daf3]">
                    <span className="material-symbols-outlined">schedule</span>
                  </div>
                  <div>
                    <p className="font-label-tech text-xs text-[#bac9cc]">Tiempo de Respuesta</p>
                    <p className="font-body-md text-sm text-[#d4e4fa] font-semibold">
                      Menos de 24 horas
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 rounded-2xl border border-[#3b494c]/40 relative">
              {submitted ? (
                /* Visual Feedback Success Card (No window.alert!) */
                <div className="py-12 text-center space-y-4 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-[#00e5ff]/20 text-[#00daf3] mx-auto flex items-center justify-center border border-[#00e5ff]/40 shadow-[0_0_20px_rgba(0,229,255,0.3)]">
                    <span className="material-symbols-outlined text-3xl">check_circle</span>
                  </div>
                  <h3 className="font-headline-md text-2xl text-[#d4e4fa]">
                    ¡Mensaje Enviado con Éxito!
                  </h3>
                  <p className="font-body-md text-[#bac9cc] max-w-md mx-auto text-sm">
                    Muchas gracias por escribir. He recibido tu mensaje y me pondré en contacto contigo lo antes posible.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 bg-[#1c2b3c] text-[#00daf3] border border-[#00daf3]/40 rounded-xl font-label-tech text-xs font-bold hover:bg-[#00daf3]/10 transition-all"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="font-headline-md text-xl text-[#d4e4fa] font-bold mb-4">
                    Formulario de Mensaje
                  </h3>

                  {errorMessage && (
                    <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 font-body-md text-xs flex items-center gap-2">
                      <span className="material-symbols-outlined text-base">error</span>
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-label-tech text-xs text-[#bac9cc] mb-1.5 font-semibold">
                        Nombre completo *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Ej. María García"
                        className="w-full px-4 py-3 bg-[#0d1c2d] border border-[#3b494c]/50 rounded-xl text-sm text-[#d4e4fa] placeholder-[#bac9cc]/50 focus:outline-none focus:border-[#00daf3] transition-all"
                      />
                    </div>

                    <div>
                      <label className="block font-label-tech text-xs text-[#bac9cc] mb-1.5 font-semibold">
                        Correo electrónico *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="ejemplo@correo.com"
                        className="w-full px-4 py-3 bg-[#0d1c2d] border border-[#3b494c]/50 rounded-xl text-sm text-[#d4e4fa] placeholder-[#bac9cc]/50 focus:outline-none focus:border-[#00daf3] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-label-tech text-xs text-[#bac9cc] mb-1.5 font-semibold">
                      Asunto
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Propuesta de proyecto / Consulta laboral"
                      className="w-full px-4 py-3 bg-[#0d1c2d] border border-[#3b494c]/50 rounded-xl text-sm text-[#d4e4fa] placeholder-[#bac9cc]/50 focus:outline-none focus:border-[#00daf3] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block font-label-tech text-xs text-[#bac9cc] mb-1.5 font-semibold">
                      Mensaje *
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Cuéntame sobre tu proyecto o consulta..."
                      className="w-full px-4 py-3 bg-[#0d1c2d] border border-[#3b494c]/50 rounded-xl text-sm text-[#d4e4fa] placeholder-[#bac9cc]/50 focus:outline-none focus:border-[#00daf3] transition-all resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-[#00e5ff] text-[#00363d] font-label-tech font-bold text-sm rounded-xl hover:bg-[#00daf3] hover:shadow-[0_0_20px_rgba(0,218,243,0.3)] transition-all active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="material-symbols-outlined animate-spin text-base">progress_activity</span>
                        <span>Enviando mensaje...</span>
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-base">send</span>
                        <span>Enviar Mensaje</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
