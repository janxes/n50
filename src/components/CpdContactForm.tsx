import React, { useState } from 'react';
import {
  Send,
  CheckCircle2,
  Mail,
  MapPin,
  ShieldCheck,
  AlertCircle,
  RefreshCw,
  FileText,
} from 'lucide-react';

interface CpdFormState {
  empresa: string;
  nombre: string;
  email: string;
  telefono: string;
  ubicacion: string;
  numRecintos: string;
  salasDimensiones: string;
  sistemaExtincion: string;
  fechaPrevista: string;
  comentarios: string;
}

const initialFormState: CpdFormState = {
  empresa: '',
  nombre: '',
  email: '',
  telefono: '',
  ubicacion: '',
  numRecintos: '',
  salasDimensiones: '',
  sistemaExtincion: 'Novec 1230 (FK-5-1-12)',
  fechaPrevista: '',
  comentarios: '',
};

export const CpdContactForm: React.FC = () => {
  const [formData, setFormData] = useState<CpdFormState>(initialFormState);
  const [submittedSummary, setSubmittedSummary] = useState<CpdFormState | null>(null);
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
      !formData.empresa.trim() ||
      !formData.nombre.trim() ||
      !formData.email.trim() ||
      !formData.telefono.trim() ||
      !formData.ubicacion.trim() ||
      !formData.numRecintos.trim() ||
      !formData.salasDimensiones.trim()
    ) {
      setErrorMessage('Por favor, completa todos los campos obligatorios marcados con *.');
      return;
    }

    if (!rgpdConsent) {
      setErrorMessage('Debes aceptar la política de privacidad para remitir la solicitud técnica.');
      return;
    }

    setIsSubmitting(true);

    const payload = {
      nombre: formData.nombre,
      empresa: formData.empresa,
      email: formData.email,
      telefono: formData.telefono,
      comunidad: 'Consulta B2B · Door Fan Test',
      localidad: formData.ubicacion,
      tipoInmueble: 'Recinto técnico protegido mediante extinción por gas',
      numRecintos: formData.numRecintos,
      salasDimensiones: formData.salasDimensiones,
      sistemaExtincion: formData.sistemaExtincion,
      fechaPrevista: formData.fechaPrevista,
      faseObra: 'Ensayo Door Fan Test (revisión de estanqueidad del recinto)',
      objetivo: `Integridad de recinto · ${formData.sistemaExtincion}`,
      mensaje:
        formData.comentarios ||
        `Solicitud técnica Door Fan Test para ${formData.numRecintos} recinto(s), dimensiones/volumen: ${formData.salasDimensiones} (${formData.sistemaExtincion}).`,
      detalles: formData.comentarios,
      ensayoRecomendado: 'Door Fan Test — Revisión de estanqueidad del recinto',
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
          responseData.error || responseData.details || 'Error al procesar el envío del formulario.'
        );
      }

      setSubmittedSummary({ ...formData });
      setFormData(initialFormState);
      setIsSubmitted(true);
    } catch (err: any) {
      console.error('Error en el formulario Door Fan Test:', err);
      setErrorMessage(err.message || 'Hubo un problema de conexión al enviar tu solicitud.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="presupuesto-cpd" className="py-20 bg-slate-900 text-white relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: B2B Engineering & PCI Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <div className="text-xs font-mono font-bold tracking-widest text-[#E30613] uppercase">
                Atención a ingenierías, empresas PCI y contratas
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
                Solicita un presupuesto técnico
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Indícanos el número de recintos, el volumen aproximado y el agente extintor previsto para
                preparar una propuesta adaptada a tu obra o instalación en{' '}
                <a href="mailto:hola@n50.es" className="text-white font-semibold underline hover:text-[#E30613]">
                  hola@n50.es
                </a>
                .
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/80 border border-slate-700/80">
                <div className="p-2.5 rounded-lg bg-[#E30613]/20 text-[#E30613] shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">Estudio previo y planificación</div>
                  <div className="text-sm font-bold text-white">Propuesta por recinto o por jornada</div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Optimizamos el coste unitario cuando se coordinan varios recintos en un mismo complejo o edificio.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/80 border border-slate-700/80">
                <div className="p-2.5 rounded-lg bg-[#142E43] text-white border border-slate-600 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">Marco de referencia</div>
                  <div className="text-sm font-bold text-white">
                    UNE-EN 15004-1:2025 · ISO 14520-1:2023 · NFPA 2001 · UNE-ISO 6183 · RIPCI
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Informes técnicos con curvas de fuga, áreas equivalentes de fuga y estimación del tiempo de permanencia previsto.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/80 border border-slate-700/80">
                <div className="p-2.5 rounded-lg bg-slate-700/70 text-white shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">Cobertura operativa</div>
                  <div className="text-sm font-bold text-white">
                    Madrid · Castilla y León · Asturias · Cantabria · País Vasco · La Rioja
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Desplazamiento a proyectos e infraestructuras críticas en el resto de la península bajo coordinación previa.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#142E43] border border-slate-700/80">
                <div className="p-2.5 rounded-lg bg-[#E30613] text-white shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                    Envío directo de planos, pliegos o esquemas
                  </div>
                  <a
                    href="mailto:hola@n50.es?subject=Env%C3%ADo%20de%20planos%20o%20pliego%20%E2%80%94%20Door%20Fan%20Test"
                    className="text-sm font-bold text-white hover:text-[#E30613] transition-colors inline-block mt-0.5"
                  >
                    hola@n50.es
                  </a>
                  <p className="text-xs text-slate-300 mt-1">
                    Puedes adjuntar plantas acotadas, alturas de falso suelo/techo o extractos del pliego técnico.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: B2B Form Card */}
          <div className="lg:col-span-7 bg-white text-slate-900 rounded-2xl p-6 sm:p-10 shadow-2xl border border-slate-200">
            {isSubmitted ? (
              <div className="text-center py-10 space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">
                  Solicitud técnica registrada
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Hemos recibido los datos del proyecto de{' '}
                  <strong className="text-slate-900">{(submittedSummary || formData).empresa}</strong> y los
                  hemos remitido al equipo técnico en{' '}
                  <strong className="text-slate-900">hola@n50.es</strong>.
                </p>

                <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 text-left text-xs space-y-1.5 max-w-md mx-auto tabular-nums">
                  <div className="font-bold text-slate-900 border-b border-slate-200 pb-1.5 mb-2">
                    Resumen de la solicitud:
                  </div>
                  <div>
                    <span className="text-slate-500">Empresa:</span>{' '}
                    {(submittedSummary || formData).empresa}
                  </div>
                  <div>
                    <span className="text-slate-500">Persona de contacto:</span>{' '}
                    {(submittedSummary || formData).nombre} ({(submittedSummary || formData).email})
                  </div>
                  <div>
                    <span className="text-slate-500">Ubicación del proyecto:</span>{' '}
                    {(submittedSummary || formData).ubicacion}
                  </div>
                  <div>
                    <span className="text-slate-500">Recintos y volumen:</span>{' '}
                    {(submittedSummary || formData).numRecintos} recinto(s) ·{' '}
                    {(submittedSummary || formData).salasDimensiones}
                  </div>
                  <div>
                    <span className="text-slate-500">Agente extintor:</span>{' '}
                    {(submittedSummary || formData).sistemaExtincion}
                  </div>
                  {(submittedSummary || formData).fechaPrevista && (
                    <div>
                      <span className="text-slate-500">Fecha prevista:</span>{' '}
                      {(submittedSummary || formData).fechaPrevista}
                    </div>
                  )}
                </div>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData(initialFormState);
                    }}
                    className="px-6 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    Enviar otra solicitud técnica
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-slate-200 pb-3">
                  <h3 className="text-xl font-bold text-slate-900">
                    Formulario técnico B2B · Door Fan Test
                  </h3>
                  <p className="text-xs text-slate-500">
                    Envío directo al área técnica de N50.es (<strong className="text-slate-700">hola@n50.es</strong>)
                  </p>
                </div>

                {errorMessage && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-xs text-red-700 font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Row 1: Empresa y Persona de contacto */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cpd-empresa" className="block text-xs font-semibold text-slate-700 mb-1">
                      Empresa / Ingeniería / Constructora *
                    </label>
                    <input
                      id="cpd-empresa"
                      type="text"
                      name="empresa"
                      required
                      value={formData.empresa}
                      onChange={handleChange}
                      placeholder="Ej. Ingeniería PCI S.L."
                      className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="cpd-nombre" className="block text-xs font-semibold text-slate-700 mb-1">
                      Persona de contacto *
                    </label>
                    <input
                      id="cpd-nombre"
                      type="text"
                      name="nombre"
                      required
                      value={formData.nombre}
                      onChange={handleChange}
                      placeholder="Ej. Laura Gómez"
                      className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Row 2: Correo electrónico y Teléfono */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cpd-email" className="block text-xs font-semibold text-slate-700 mb-1">
                      Correo electrónico *
                    </label>
                    <input
                      id="cpd-email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="nombre@empresa.es"
                      className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="cpd-telefono" className="block text-xs font-semibold text-slate-700 mb-1">
                      Teléfono *
                    </label>
                    <input
                      id="cpd-telefono"
                      type="tel"
                      name="telefono"
                      required
                      value={formData.telefono}
                      onChange={handleChange}
                      placeholder="600 000 000"
                      className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Row 3: Ubicación del proyecto y Número de recintos */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cpd-ubicacion" className="block text-xs font-semibold text-slate-700 mb-1">
                      Ubicación del proyecto *
                    </label>
                    <input
                      id="cpd-ubicacion"
                      type="text"
                      name="ubicacion"
                      required
                      value={formData.ubicacion}
                      onChange={handleChange}
                      placeholder="Ej. Tres Cantos (Madrid) / Logroño"
                      className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="cpd-num-recintos" className="block text-xs font-semibold text-slate-700 mb-1">
                      Número de recintos *
                    </label>
                    <input
                      id="cpd-num-recintos"
                      type="text"
                      name="numRecintos"
                      required
                      value={formData.numRecintos}
                      onChange={handleChange}
                      placeholder="Ej. 2 salas CPD y 1 archivo"
                      className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Row 4: Dimensiones/volumen y Tipo de agente extintor */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cpd-dimensiones" className="block text-xs font-semibold text-slate-700 mb-1">
                      Dimensiones y volumen aproximado *
                    </label>
                    <input
                      id="cpd-dimensiones"
                      type="text"
                      name="salasDimensiones"
                      required
                      value={formData.salasDimensiones}
                      onChange={handleChange}
                      placeholder="Ej. 45 m² × 3,2 m altura (~144 m³)"
                      className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="cpd-sistema" className="block text-xs font-semibold text-slate-700 mb-1">
                      Tipo de agente extintor
                    </label>
                    <select
                      id="cpd-sistema"
                      name="sistemaExtincion"
                      value={formData.sistemaExtincion}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] bg-white"
                    >
                      <option value="Novec 1230 (FK-5-1-12)">Novec 1230 (FK-5-1-12)</option>
                      <option value="FM-200 (HFC-227ea)">FM-200 (HFC-227ea)</option>
                      <option value="Inergen / Gas inerte (IG-541 / IG-55)">Inergen / Gas inerte (IG-541 / IG-55)</option>
                      <option value="Argón / Nitrógeno (IG-01 / IG-100)">Argón / Nitrógeno (IG-01 / IG-100)</option>
                      <option value="CO₂ (UNE-ISO 6183)">CO₂ (UNE-ISO 6183)</option>
                      <option value="Sin extinción por gas (solo hermeticidad)">Sin extinción por gas (solo hermeticidad)</option>
                      <option value="Por determinar / Otro agente">Por determinar / Otro agente</option>
                    </select>
                  </div>
                </div>

                {/* Row 5: Fecha prevista del ensayo */}
                <div>
                  <label htmlFor="cpd-fecha" className="block text-xs font-semibold text-slate-700 mb-1">
                    Fecha prevista del ensayo
                  </label>
                  <input
                    id="cpd-fecha"
                    type="text"
                    name="fechaPrevista"
                    value={formData.fechaPrevista}
                    onChange={handleChange}
                    placeholder="Ej. Semana del 15 de mayo o fase de entrega de obra"
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] focus:border-transparent transition-all"
                  />
                </div>

                {/* Row 6: Requisitos técnicos del proyecto */}
                <div>
                  <label htmlFor="cpd-comentarios" className="block text-xs font-semibold text-slate-700 mb-1">
                    Requisitos técnicos del proyecto
                  </label>
                  <textarea
                    id="cpd-comentarios"
                    name="comentarios"
                    rows={3}
                    value={formData.comentarios}
                    onChange={handleChange}
                    placeholder="Indica tiempo de permanencia previsto en proyecto, existencia de falso suelo o falso techo, norma aplicada (UNE-EN 15004, ISO 14520, NFPA 2001, UNE-ISO 6183) o condiciones de acceso..."
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#E30613] focus:border-transparent"
                  />
                  <p className="text-[11px] text-slate-500 mt-1.5">
                    ¿Necesitas remitir planos o pliego técnico? Puedes enviarlos directamente a{' '}
                    <a
                      href="mailto:hola@n50.es?subject=Documentaci%C3%B3n%20t%C3%A9cnica%20Door%20Fan%20Test"
                      className="text-[#142E43] font-semibold underline hover:text-[#E30613]"
                    >
                      hola@n50.es
                    </a>{' '}
                    indicando el nombre de tu empresa y proyecto.
                  </p>
                </div>

                {/* RGPD Consent */}
                <div className="flex items-start gap-2.5 pt-1">
                  <input
                    type="checkbox"
                    id="cpd-rgpd"
                    checked={rgpdConsent}
                    onChange={(e) => setRgpdConsent(e.target.checked)}
                    className="mt-0.5 accent-[#E30613] rounded cursor-pointer"
                  />
                  <label htmlFor="cpd-rgpd" className="text-[11px] text-slate-500 leading-tight">
                    Acepto el tratamiento de mis datos profesionales exclusivamente por parte de{' '}
                    <strong>N50.es</strong> para preparar la oferta técnica solicitada conforme al RGPD.
                  </label>
                </div>

                {/* Submit Button */}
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
                        <span>Solicitar presupuesto Door Fan Test</span>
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
