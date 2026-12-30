import React, { useState } from 'react';
import {
  Send,
  CheckCircle2,
  Mail,
  MapPin,
  ShieldCheck,
  AlertCircle,
  RefreshCw,
  Euro,
} from 'lucide-react';

interface HomeDiagFormState {
  nombre: string;
  email: string;
  telefono: string;
  ubicacion: string;
  tipoVivienda: string;
  superficieM2: string;
  problema: string;
}

const initialState: HomeDiagFormState = {
  nombre: '',
  email: '',
  telefono: '',
  ubicacion: '',
  tipoVivienda: 'Piso',
  superficieM2: '',
  problema: '',
};

export const HomeDiagnosticForm: React.FC = () => {
  const [formData, setFormData] = useState<HomeDiagFormState>(initialState);
  const [submittedSummary, setSubmittedSummary] = useState<HomeDiagFormState | null>(null);
  const [rgpdConsent, setRgpdConsent] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (
      !formData.nombre.trim() ||
      !formData.email.trim() ||
      !formData.telefono.trim() ||
      !formData.ubicacion.trim()
    ) {
      setErrorMessage('Por favor, completa tu nombre, email, teléfono y localidad/provincia.');
      return;
    }

    if (!rgpdConsent) {
      setErrorMessage('Debes aceptar la política de privacidad para enviar la solicitud.');
      return;
    }

    setIsSubmitting(true);

    const payload = {
      nombre: formData.nombre,
      email: formData.email,
      telefono: formData.telefono,
      comunidad: 'Particulares · Diagnóstico de fugas en vivienda',
      localidad: formData.ubicacion,
      tipoInmueble: formData.tipoVivienda,
      superficieM2: formData.superficieM2,
      faseObra: 'Vivienda existente habitada',
      objetivo: 'Auditoría de fugas de aire y termografía FLIR (desde 350 €)',
      mensaje:
        formData.problema ||
        `Solicitud de auditoría de fugas de aire en ${formData.tipoVivienda} (${formData.ubicacion}).`,
      detalles: formData.problema,
      ensayoRecomendado: 'Auditoría de fugas de aire en vivienda (desde 350 €)',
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
        throw new Error(
          responseData.error || responseData.details || 'Error al procesar el envío a través de Resend.'
        );
      }

      setSubmittedSummary({ ...formData });
      setFormData(initialState);
      setIsSubmitted(true);
    } catch (err: any) {
      console.error('Error en el formulario de diagnóstico:', err);
      setErrorMessage(err.message || 'Hubo un problema de conexión al enviar tu solicitud.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="presupuesto-vivienda" className="py-20 bg-slate-900 text-white relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <div className="text-xs font-mono font-bold tracking-widest text-[#E30613] uppercase">
                Atención a propietarios y particulares
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
                Recupera el confort de tu casa y deja de tirar energía
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Cuéntanos qué notas en tu vivienda (habitaciones frías, ruido, ventanas nuevas que filtran aire...)
                y te enviamos presupuesto cerrado en menos de 24 horas en{' '}
                <a href="mailto:hola@n50.es" className="text-white font-semibold underline hover:text-[#E30613]">
                  hola@n50.es
                </a>
                .
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#142E43] border border-slate-700/80">
                <div className="p-2.5 rounded-lg bg-[#E30613] text-white shrink-0">
                  <Euro className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                    Tarifa transparente
                  </div>
                  <div className="text-sm font-bold text-white mt-0.5 tabular-nums">
                    Auditoría completa desde 350 €
                  </div>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Presupuesto cerrado antes de acudir, ajustado a m² y desplazamiento.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/80 border border-slate-700/80">
                <div className="p-2.5 rounded-lg bg-slate-700/70 text-white shrink-0">
                  <ShieldCheck className="w-5 h-5 text-[#E30613]" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">Consultora independiente</div>
                  <div className="text-sm font-bold text-white">No vendemos ventanas ni reformas</div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Informe 100 % objetivo para que sepas exactamente qué sellar sin gastos innecesarios.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/80 border border-slate-700/80">
                <div className="p-2.5 rounded-lg bg-[#142E43] text-white border border-slate-600 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">Cobertura geográfica</div>
                  <div className="text-sm font-bold text-white">
                    Madrid · Castilla y León · Asturias · Cantabria · País Vasco · La Rioja
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/80 border border-slate-700/80">
                <div className="p-2.5 rounded-lg bg-[#E30613]/20 text-[#E30613] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">Contacto directo</div>
                  <a
                    href="mailto:hola@n50.es"
                    className="text-sm font-bold text-white hover:text-[#E30613] transition-colors"
                  >
                    hola@n50.es
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Homeowner Quick Form */}
          <div className="lg:col-span-7 bg-white text-slate-900 rounded-2xl p-6 sm:p-10 shadow-2xl border border-slate-200">
            {isSubmitted ? (
              <div className="text-center py-10 space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">
                  ¡Solicitud enviada correctamente!
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Hemos remitido tu consulta a{' '}
                  <strong className="text-slate-900">hola@n50.es</strong>. Te responderemos en menos de 24 horas
                  con el presupuesto cerrado para tu vivienda en{' '}
                  <strong className="text-slate-900">{(submittedSummary || formData).ubicacion}</strong>.
                </p>

                <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 text-left text-xs space-y-1.5 max-w-md mx-auto">
                  <div className="font-bold text-slate-900 border-b border-slate-200 pb-1.5 mb-2">
                    Resumen de tu consulta:
                  </div>
                  <div>
                    <span className="text-slate-500">Nombre:</span>{' '}
                    {(submittedSummary || formData).nombre} ({(submittedSummary || formData).email})
                  </div>
                  <div>
                    <span className="text-slate-500">Teléfono:</span>{' '}
                    {(submittedSummary || formData).telefono}
                  </div>
                  <div>
                    <span className="text-slate-500">Vivienda:</span>{' '}
                    {(submittedSummary || formData).tipoVivienda}
                    {(submittedSummary || formData).superficieM2
                      ? ` · ${(submittedSummary || formData).superficieM2} m²`
                      : ''}
                  </div>
                  <div>
                    <span className="text-slate-500">Localidad / Provincia:</span>{' '}
                    {(submittedSummary || formData).ubicacion}
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData(initialState);
                    }}
                    className="px-6 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-slate-200 pb-3">
                  <h3 className="text-xl font-bold text-slate-900">
                    Formulario rápido de presupuesto para viviendas
                  </h3>
                  <p className="text-xs text-slate-500">
                    Respuesta en menos de 24 horas en <strong className="text-slate-700">hola@n50.es</strong>
                  </p>
                </div>

                {errorMessage && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-xs text-red-700 font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="hd-nombre" className="block text-xs font-semibold text-slate-700 mb-1">
                      Nombre *
                    </label>
                    <input
                      id="hd-nombre"
                      type="text"
                      name="nombre"
                      required
                      value={formData.nombre}
                      onChange={handleChange}
                      placeholder="Ej. Marta Sánchez"
                      className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="hd-email" className="block text-xs font-semibold text-slate-700 mb-1">
                      Email *
                    </label>
                    <input
                      id="hd-email"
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="hd-telefono" className="block text-xs font-semibold text-slate-700 mb-1">
                      Teléfono *
                    </label>
                    <input
                      id="hd-telefono"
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
                    <label htmlFor="hd-ubicacion" className="block text-xs font-semibold text-slate-700 mb-1">
                      Localidad / Provincia *
                    </label>
                    <input
                      id="hd-ubicacion"
                      type="text"
                      name="ubicacion"
                      required
                      value={formData.ubicacion}
                      onChange={handleChange}
                      placeholder="Ej. Chamberí, Madrid / Valladolid..."
                      className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="hd-tipo" className="block text-xs font-semibold text-slate-700 mb-1">
                      Tipo de vivienda
                    </label>
                    <select
                      id="hd-tipo"
                      name="tipoVivienda"
                      value={formData.tipoVivienda}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] bg-white"
                    >
                      <option value="Piso">Piso</option>
                      <option value="Chalet adosado o pareado">Chalet adosado o pareado</option>
                      <option value="Chalet independiente">Chalet independiente</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="hd-superficie" className="block text-xs font-semibold text-slate-700 mb-1">
                      Superficie aproximada (m²)
                    </label>
                    <input
                      id="hd-superficie"
                      type="number"
                      name="superficieM2"
                      value={formData.superficieM2}
                      onChange={handleChange}
                      placeholder="Ej. 95"
                      className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="hd-problema" className="block text-xs font-semibold text-slate-700 mb-1">
                    ¿Qué problema notas en casa?
                  </label>
                  <textarea
                    id="hd-problema"
                    name="problema"
                    rows={3}
                    value={formData.problema}
                    onChange={handleChange}
                    placeholder="Ej. Cambiamos las ventanas pero sigue entrando aire por las persianas y el dormitorio está frío..."
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] focus:border-transparent"
                  />
                </div>

                <div className="flex items-start gap-2.5 pt-1">
                  <input
                    type="checkbox"
                    id="hd-rgpd"
                    checked={rgpdConsent}
                    onChange={(e) => setRgpdConsent(e.target.checked)}
                    className="mt-0.5 accent-[#E30613] rounded cursor-pointer"
                  />
                  <label htmlFor="hd-rgpd" className="text-[11px] text-slate-500 leading-tight">
                    Acepto el tratamiento de mis datos por parte de{' '}
                    <strong>N50.es Blowerdoor Test</strong> para preparar y enviar el presupuesto solicitado
                    conforme al RGPD. No cedemos datos a terceros.
                  </label>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-xl text-sm font-bold text-white bg-[#E30613] hover:bg-[#c30510] active:scale-[0.99] transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Enviando solicitud...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Solicitar presupuesto para mi vivienda</span>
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
