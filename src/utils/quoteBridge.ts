import { QuoteFormData } from '../types';

export const QUOTE_TRANSFER_EVENT = 'n50:apply-quote-data';
export const QUOTE_TRANSFER_STORAGE_KEY = 'n50_pending_quote_data';

const COMUNIDAD_MAP: Record<string, string> = {
  'Euskadi (País Vasco)': 'Euskadi',
  'País Vasco': 'Euskadi',
  'Otras provincias limítrofes': 'Otras provincias',
};

const TIPO_INMUEBLE_MAP: Record<string, string> = {
  'Vivienda adosada / pareada': 'Vivienda adosada o pareada',
};

const FASE_OBRA_MAP: Record<string, string> = {
  'Fin de obra (terminado para entrar a vivir)': 'Fin de obra (terminado)',
  'En fase de proyecto / redacción técnica': 'En proyecto / diseño previo',
};

export function normalizeQuoteData(data: Partial<QuoteFormData>): Partial<QuoteFormData> {
  const normalized: Partial<QuoteFormData> = { ...data };

  if (normalized.comunidad && COMUNIDAD_MAP[normalized.comunidad]) {
    normalized.comunidad = COMUNIDAD_MAP[normalized.comunidad];
  }
  if (normalized.tipoInmueble && TIPO_INMUEBLE_MAP[normalized.tipoInmueble]) {
    normalized.tipoInmueble = TIPO_INMUEBLE_MAP[normalized.tipoInmueble];
  }
  if (normalized.faseObra && FASE_OBRA_MAP[normalized.faseObra]) {
    normalized.faseObra = FASE_OBRA_MAP[normalized.faseObra];
  }

  return normalized;
}

export function scrollToSection(sectionId: string): void {
  if (typeof window === 'undefined') return;
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function dispatchQuoteTransfer(
  data: Partial<QuoteFormData>,
  targetSectionId = 'contacto'
): void {
  if (typeof window === 'undefined') return;
  const normalized = normalizeQuoteData(data);

  try {
    window.sessionStorage.setItem(QUOTE_TRANSFER_STORAGE_KEY, JSON.stringify(normalized));
  } catch {
    // Ignore storage quota / privacy mode errors
  }

  window.dispatchEvent(
    new CustomEvent<Partial<QuoteFormData>>(QUOTE_TRANSFER_EVENT, {
      detail: normalized,
    })
  );

  scrollToSection(targetSectionId);

  window.setTimeout(() => {
    const container = document.getElementById(targetSectionId);
    const nameInput = container?.querySelector<HTMLInputElement>('input[name="nombre"]');
    if (nameInput) {
      nameInput.focus({ preventScroll: true });
    }
  }, 450);
}
