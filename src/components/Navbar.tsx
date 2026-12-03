import React, { useState } from 'react';
import { Logo } from './Logo';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenCloudflareModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 h-20">
        {/* Brand */}
        <a
          href="/"
          className="whitespace-nowrap shrink-0 group focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#E30613] rounded-md"
          aria-label="N50.es Blowerdoor Test - Inicio"
        >
          <Logo />
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700">
          <a href="/" className="hover:text-[#E30613] transition-colors whitespace-nowrap shrink-0">
            Inicio
          </a>
          <a href="/ensayo-blower-door" className="hover:text-[#E30613] transition-colors whitespace-nowrap shrink-0">
            Ensayo Blower Door
          </a>
          <a href="/deteccion-fugas" className="hover:text-[#E30613] transition-colors whitespace-nowrap shrink-0">
            Detección de Fugas
          </a>
          <a href="/blog" className="hover:text-[#E30613] transition-colors whitespace-nowrap shrink-0">
            Blog
          </a>
          <a href="/contacto" className="hover:text-[#E30613] transition-colors whitespace-nowrap shrink-0">
            Contacto
          </a>
        </nav>

        {/* Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contacto"
            className="inline-flex items-center gap-1 px-4 py-2 text-xs md:text-sm font-semibold text-white bg-[#E30613] hover:bg-[#c30510] active:scale-[0.98] transition-all rounded-lg shadow-sm whitespace-nowrap shrink-0"
          >
            <span>Pedir Presupuesto</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-slate-900 focus:outline-hidden cursor-pointer"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 shadow-xl space-y-3">
          <div className="flex flex-col space-y-2 text-base font-medium text-slate-800">
            <a
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-md hover:bg-slate-100 transition-colors"
            >
              Inicio
            </a>
            <a
              href="/ensayo-blower-door"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-md hover:bg-slate-100 transition-colors"
            >
              Ensayo Blower Door (ISO 9972)
            </a>
            <a
              href="/deteccion-fugas"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-md hover:bg-slate-100 transition-colors"
            >
              Detección de Fugas (Termografía)
            </a>
            <a
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-md hover:bg-slate-100 transition-colors font-semibold text-[#142E43]"
            >
              Blog Técnico
            </a>
            <a
              href="/contacto"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-md hover:bg-slate-100 transition-colors text-[#E30613] font-semibold"
            >
              Contacto y Presupuesto
            </a>
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <a
              href="/contacto"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold text-white bg-[#E30613] rounded-lg"
            >
              <span>Solicitar Ensayo Blowerdoor</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
