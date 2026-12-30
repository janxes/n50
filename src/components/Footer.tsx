import React from 'react';
import { Logo } from './Logo';
import { Mail, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 text-xs pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Col (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <Logo variant="light" />
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Especialistas en ensayos de hermeticidad al aire mediante sistema Minneapolis BlowerDoor,
              termografía infrarroja de alta resolución, detección por humo trazador y microanemometría según
              norma UNE-EN ISO 9972 y estándar Passivhaus.
            </p>
            <div className="flex items-center gap-2 text-white font-mono text-xs">
              <Mail className="w-4 h-4 text-[#E30613]" />
              <a href="mailto:hola@n50.es" className="hover:text-[#E30613] transition-colors font-bold">
                hola@n50.es
              </a>
            </div>
          </div>

          {/* Nav links */}
          <div className="space-y-3">
            <div className="font-bold text-white text-xs uppercase tracking-wider font-mono">
              Navegación
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="/ensayo-blower-door/" className="hover:text-white transition-colors">
                  Ensayo Blower Door (ISO 9972)
                </a>
              </li>
              <li>
                <a href="/deteccion-fugas/" className="hover:text-white transition-colors">
                  Detección de Infiltraciones
                </a>
              </li>
              <li>
                <a href="/ensayo-estanqueidad-salas-cpd-extincion-gas/" className="hover:text-white transition-colors">
                  Door Fan Test
                </a>
              </li>
              <li>
                <a href="/diagnostico-fugas-aire-vivienda/" className="hover:text-white transition-colors">
                  Diagnóstico de viviendas
                </a>
              </li>
              <li>
                <a href="/blog/" className="hover:text-white transition-colors">
                  Blog Técnico
                </a>
              </li>
              <li>
                <a href="/contacto/" className="hover:text-white transition-colors">
                  Contacto y Presupuesto
                </a>
              </li>
            </ul>
          </div>

          {/* Territorios */}
          <div className="space-y-3">
            <div className="font-bold text-white text-xs uppercase tracking-wider font-mono">
              Cobertura
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <span className="text-slate-300">Madrid (Sede y Base)</span>
              </li>
              <li>
                <span className="text-slate-300">Castilla y León (9 provincias)</span>
              </li>
              <li>
                <span className="text-slate-300">Principado de Asturias</span>
              </li>
              <li>
                <span className="text-slate-300">Cantabria</span>
              </li>
              <li>
                <span className="text-slate-300">Euskadi (País Vasco)</span>
              </li>
              <li>
                <span className="text-slate-300">La Rioja</span>
              </li>
            </ul>
          </div>

          {/* Herramientas */}
          <div className="space-y-3">
            <div className="font-bold text-white text-xs uppercase tracking-wider font-mono">
              Normativa & AEO
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="/ensayo-blower-door/" className="hover:text-white transition-colors">
                  Norma UNE-EN ISO 9972
                </a>
              </li>
              <li>
                <a href="/#simulador" className="hover:text-white transition-colors">
                  Simulador de Presión 50 Pa
                </a>
              </li>
              <li>
                <a href="/#calculador" className="hover:text-white transition-colors">
                  Calcula tu Ensayo
                </a>
              </li>
              <li>
                <a href="/diagnostico-vivienda/#casos-reales" className="hover:text-white transition-colors">
                  Casos de Estudio
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} N50.es Blowerdoor Test. Todos los derechos reservados.
            <span className="mx-2">·</span>
            Norma UNE-EN ISO 9972:2019
            <span className="mx-2">·</span>
            Estándar Passivhaus
          </div>

          <div className="flex items-center gap-4">
            <span>Privacidad & RGPD</span>
            <span>Aviso Legal</span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <span>Subir</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
