import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, Mail, MapPin, ShieldCheck, AlertCircle, RefreshCw, Euro } from 'lucide-react';
import { QuoteFormData } from '../types';
import {
  QUOTE_TRANSFER_EVENT,
  QUOTE_TRANSFER_STORAGE_KEY,
  normalizeQuoteData,
} from '../utils/quoteBridge';

interface ContactFormProps {
  initialData?: Partial<QuoteFormData>;
}

export const ContactForm: React.FC<ContactFormProps> = ({ initialData }) => {
  const [formData, setFormData] = useState<QuoteFormData>({
    nombre: '',
    email: '',
    telefono: '',
    comunidad: 'Madrid y alrededores',
    localidad: '',
    tipoInmueble: 'Vivienda unifamiliar aislada',
    superficieM2: '',
    faseObra: 'Obra en curso (estructura y cerramiento)',
    objetivo: 'Certificación Passivhaus / EnerPHit',
    detalles: '',
    ensayoRecomendado: '',
  });

  const [submittedSummary, setSubmittedSummary] = useState<QuoteFormData | null>(null);
  const [rgpdConsent, setRgpdConsent] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    if (initialData) {
      setFormData((prev) => ({
        ...prev,
        ...normalizeQuoteData(initialData),
      }));
    }
  }, [initialData]);

  useEffect(() => {
    const applyIncoming = (incoming: Partial<QuoteFormData>) => {
      const normalized = normalizeQuoteData(incoming);
      setIsSubmitted(false);
      setErrorMessage('');
      setFormData((prev) => ({
        ...prev,
        ...normalized,
      }));
    };

    try {
      const pendingRaw = window.sessionStorage.getItem(QUOTE_TRANSFER_STORAGE_KEY);
      if (pendingRaw) {
        const parsed = JSON.parse(pendingRaw) as Partial<QuoteFormData>;
        applyIncoming(parsed);
        window.sessionStorage.removeItem(QUOTE_TRANSFER_STORAGE_KEY);
      }
    } catch {
      // Ignore invalid or inaccessible storage
    }

    const handleQuoteTransfer = (event: Event) => {
      const customEvent = event as CustomEvent<Partial<QuoteFormData>>;
      if (customEvent.detail) {
        applyIncoming(customEvent.detail);
        try {
          window.sessionStorage.removeItem(QUOTE_TRANSFER_STORAGE_KEY);
        } catch {
          // Ignore storage errors
        }
      }
    };

    window.addEventListener(QUOTE_TRANSFER_EVENT, handleQuoteTransfer);
    return () => {
      window.removeEventListener(QUOTE_TRANSFER_EVENT, handleQuoteTransfer);
    };
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.nombre.trim() || !formData.email.trim() || !formData.telefono.trim()) {
      setErrorMessage('Por favor, completa tu nombre, correo electrónico y teléfono.');
      return;
    }

    if (!rgpdConsent) {
      setErrorMessage('Debes aceptar la política de privacidad para remitir la solicitud.');
      return;
    }

    setIsSubmitting(true);

    const payload = {
      nombre: formData.nombre,
      email: formData.email,
      telefono: formData.telefono,
      comunidad: formData.comunidad,
      localidad: formData.localidad,
      tipoInmueble: formData.tipoInmueble,
      superficieM2: formData.superficieM2,
      faseObra: formData.faseObra,
      objetivo: formData.objetivo,
      mensaje: formData.detalles || 'Solicitud de ensayo Blowerdoor para vivienda/edificio',
      detalles: formData.detalles,
      ensayoRecomendado: formData.ensayoRecomendado,
    };

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const responseData = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(responseData.error || responseData.details || 'Error al procesar el envío a través de Resend.');
      }

      setSubmittedSummary({ ...formData });

      // Limpiamos los campos del formulario
      setFormData({
        nombre: '',
        email: '',
        telefono: '',
        comunidad: 'Madrid y alrededores',
        localidad: '',
        tipoInmueble: 'Vivienda unifamiliar aislada',
        superficieM2: '',
        faseObra: 'Obra en curso (estructura y cerramiento)',
        objetivo: 'Certificación Passivhaus / EnerPHit',
        detalles: '',
        ensayoRecomendado: '',
      });

      setIsSubmitted(true);
    } catch (err: any) {
      console.error("Error en el formulario:", err);
      setErrorMessage(err.message || 'Hubo un problema de conexión al enviar tu solicitud.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="py-20 bg-slate-900 text-white relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact Info & Value Promises (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <div className="text-xs font-mono font-bold tracking-widest text-[#E30613] uppercase">
                Contacto directo y presupuestos
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
                Pide presupuesto para tu ensayo Blowerdoor
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Respondemos en menos de 24 horas con una propuesta técnica ajustada a los metros cuadrados,
                ubicación del inmueble y los requisitos específicos de tu proyecto.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/80 border border-slate-700/80">
                <div className="p-2.5 rounded-lg bg-[#E30613]/20 text-[#E30613]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">Correo de contacto directo</div>
                  <a
                    href="mailto:hola@n50.es"
                    className="text-base font-bold text-white hover:text-[#E30613] transition-colors"
                  >
                    hola@n50.es
                  </a>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Envío directo de planos, memorias técnicas o dudas de proyecto.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/80 border border-slate-700/80">
                <div className="p-2.5 rounded-lg bg-[#142E43] text-white border border-slate-600">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">Base operativa y desplazamientos</div>
                  <div className="text-sm font-bold text-white">Madrid · Castilla y León · Asturias · Cantabria · Euskadi · La Rioja</div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Furgón técnico totalmente equipado con sistema Minneapolis BlowerDoor.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/80 border border-slate-700/80">
                <div className="p-2.5 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-800/60">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-emerald-400 font-mono font-semibold">Garantía de rigor</div>
                  <div className="text-sm font-semibold text-white">Equipos oficiales calibrados según UNE-EN ISO 9972</div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Informes técnicos visables y válidos para certificación Passivhaus y CTE.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#142E43] border border-slate-700/80 border-l-4 border-l-[#E30613]">
                <div className="p-2.5 rounded-lg bg-[#E30613] text-white shrink-0">
                  <Euro className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                    Presupuesto transparente
                  </div>
                  <p className="text-sm font-semibold text-white mt-0.5 leading-snug">
                    Tarifas orientativas: Ensayos Blower Door desde 350 € (según superficie, fase de obra y desplazamiento).
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-white text-slate-900 rounded-2xl p-6 sm:p-10 shadow-2xl border border-slate-200">
            {isSubmitted ? (
              <div className="text-center py-10 space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">
                  ¡Solicitud recibida con éxito!
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Hemos registrado tus datos para remitirlos al equipo técnico en{' '}
                  <strong className="text-slate-900">hola@n50.es</strong>. Analizaremos las especificaciones
                  de tu inmueble en <strong className="text-slate-900">{(submittedSummary || formData).comunidad}</strong> y te
                  enviaremos una propuesta formal en menos de 24 horas laborables.
                </p>

                {/* Summary of submitted data */}
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 text-left text-xs space-y-1.5 max-w-md mx-auto">
                  <div className="font-bold text-slate-900 border-b pb-1 mb-2">Resumen de la consulta:</div>
                  <div><span className="text-slate-500">Contacto:</span> {(submittedSummary || formData).nombre} ({(submittedSummary || formData).email})</div>
                  <div><span className="text-slate-500">Teléfono:</span> {(submittedSummary || formData).telefono}</div>
                  <div><span className="text-slate-500">Inmueble:</span> {(submittedSummary || formData).tipoInmueble} ({(submittedSummary || formData).superficieM2 || 'Superficie no indicada'} m²)</div>
                  <div><span className="text-slate-500">Fase / Objetivo:</span> {(submittedSummary || formData).faseObra} / {(submittedSummary || formData).objetivo}</div>
                  {(submittedSummary || formData).ensayoRecomendado && (
                    <div className="text-[#E30613] font-semibold pt-1">
                      Ensayo sugerido: {(submittedSummary || formData).ensayoRecomendado}
                    </div>
                  )}
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        nombre: '',
                        email: '',
                        telefono: '',
                        comunidad: 'Madrid y alrededores',
                        localidad: '',
                        tipoInmueble: 'Vivienda unifamiliar aislada',
                        superficieM2: '',
                        faseObra: 'Obra en curso (estructura y cerramiento)',
                        objetivo: 'Certificación Passivhaus / EnerPHit',
                        detalles: '',
                        ensayoRecomendado: '',
                      });
                    }}
                    className="px-6 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    Enviar otra solicitud
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-slate-200 pb-3">
                  <h3 className="text-xl font-bold text-slate-900">
                    Formulario de solicitud de ensayo
                  </h3>
                  <p className="text-xs text-slate-500">
                    Destino directo a: <strong className="text-slate-700">hola@n50.es</strong>
                  </p>
                </div>

                {errorMessage && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-xs text-red-700 font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Pre-fill banner if coming from calculator or service selector */}
                {formData.ensayoRecomendado && (
                  <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-slate-800 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-[#E30613]">
                        <strong>Ensayo preseleccionado:</strong> {formData.ensayoRecomendado}
                      </div>
                      <button
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, ensayoRecomendado: '' }))}
                        className="text-[11px] font-semibold text-slate-500 hover:text-slate-800 underline shrink-0 cursor-pointer"
                      >
                        Quitar
                      </button>
                    </div>
                    <div className="text-[11px] text-slate-600">
                      {formData.comunidad} · {formData.tipoInmueble} · {formData.faseObra} · {formData.objetivo}
                    </div>
                  </div>
                )}

                {/* Row 1: Nombre y Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Nombre y Apellidos *
                    </label>
                    <input
                      type="text"
                      name="nombre"
                      required
                      value={formData.nombre}
                      onChange={handleChange}
                      placeholder="Ej. Carlos Martínez"
                      className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="tu-correo@ejemplo.com"
                      className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Row 2: Teléfono y Ubicación */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Teléfono de Contacto *
                    </label>
                    <input
                      type="tel"
                      name="telefono"
                      required
                      value={formData.telefono}
                      onChange={handleChange}
                      placeholder="600 000 000"
                      className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Comunidad o Territorio *
                    </label>
                    <select
                      name="comunidad"
                      value={formData.comunidad}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] focus:border-transparent bg-white"
                    >
                      <option value="Madrid y alrededores">Madrid y alrededores (Base)</option>
                      <option value="Castilla y León">Castilla y León (Valladolid, Burgos, León...)</option>
                      <option value="Asturias">Asturias (Oviedo, Gijón...)</option>
                      <option value="Cantabria">Cantabria (Santander...)</option>
                      <option value="Euskadi">Euskadi (Bilbao, Donostia, Vitoria)</option>
                      <option value="La Rioja">La Rioja (Logroño, Calahorra, Haro...)</option>
                      <option value="Otras provincias">Otras provincias limítrofes</option>
                    </select>
                  </div>
                </div>

                {/* Row 3: Localidad / Superficie */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Municipio o Localidad exacta
                    </label>
                    <input
                      type="text"
                      name="localidad"
                      value={formData.localidad}
                      onChange={handleChange}
                      placeholder="Ej. Torrelodones, Palencia, Gijón..."
                      className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Superficie útil aproximada (m²)
                    </label>
                    <input
                      type="number"
                      name="superficieM2"
                      value={formData.superficieM2}
                      onChange={handleChange}
                      placeholder="Ej. 160"
                      className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Row 4: Tipo Inmueble y Fase */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Tipo de Inmueble
                    </label>
                    <select
                      name="tipoInmueble"
                      value={formData.tipoInmueble}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] bg-white"
                    >
                      <option value="Vivienda unifamiliar aislada">Vivienda unifamiliar aislada</option>
                      <option value="Vivienda adosada o pareada">Vivienda adosada o pareada</option>
                      <option value="Piso en bloque plurifamiliar">Piso en bloque plurifamiliar</option>
                      <option value="Edificio terciario o bloque completo">Edificio terciario o bloque completo</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Fase actual de la obra
                    </label>
                    <select
                      name="faseObra"
                      value={formData.faseObra}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] bg-white"
                    >
                      <option value="Obra en curso (estructura y cerramiento)">Obra en curso (antes de pladur - Intermedio)</option>
                      <option value="Fin de obra (terminado)">Fin de obra (terminado - Final oficial)</option>
                      <option value="En proyecto / diseño previo">En proyecto / diseño previo</option>
                      <option value="Edificio existente habitado">Edificio existente (auditoría patologías)</option>
                    </select>
                  </div>
                </div>

                {/* Row 5: Detalles / Mensaje */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Detalles adicionales o comentarios del proyecto
                  </label>
                  <textarea
                    name="detalles"
                    rows={3}
                    value={formData.detalles}
                    onChange={handleChange}
                    placeholder="Indica si requieres certificación Passivhaus, fecha estimada para el ensayo o dudas técnicas..."
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] focus:border-transparent"
                  />
                </div>

                {/* RGPD Consent */}
                <div className="flex items-start gap-2.5 pt-1">
                  <input
                    type="checkbox"
                    id="rgpd"
                    checked={rgpdConsent}
                    onChange={(e) => setRgpdConsent(e.target.checked)}
                    className="mt-0.5 accent-[#E30613] rounded cursor-pointer"
                  />
                  <label htmlFor="rgpd" className="text-[11px] text-slate-500 leading-tight">
                    Acepto el tratamiento de mis datos personales exclusivamente por parte de{' '}
                    <strong>N50.es Blowerdoor Test</strong> para la elaboración y envío del presupuesto
                    solicitado conforme al RGPD. No cedemos datos a terceros.
                  </label>
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-xl text-sm font-bold text-white bg-[#E30613] hover:bg-[#c30510] active:scale-[0.99] transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Enviando...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Enviar solicitud de presupuesto a hola@n50.es</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
