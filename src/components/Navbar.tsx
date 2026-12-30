import React, { useState, useRef, useEffect } from 'react';
import { Logo } from './Logo';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';

const diagnosticoLinks = [
  {
    label: 'Diagnóstico de viviendas',
    href: '/diagnostico-fugas-aire-vivienda/',
  },
  {
    label: 'Problemas habituales y guías',
    href: '/diagnostico-vivienda/#problemas-y-guias',
  },
  {
    label: 'Casos reales',
    href: '/diagnostico-vivienda/#casos-reales',
  },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [diagnosticoOpen, setDiagnosticoOpen] = useState(false);
  const [mobileDiagnosticoOpen, setMobileDiagnosticoOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimeout = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const openDesktopMenu = () => {
    clearCloseTimeout();
    setDiagnosticoOpen(true);
  };

  const scheduleCloseDesktopMenu = () => {
    clearCloseTimeout();
    closeTimeoutRef.current = setTimeout(() => {
      setDiagnosticoOpen(false);
    }, 120);
  };

  useEffect(() => {
    const handlePointerOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDiagnosticoOpen(false);
      }
    };

    const handleFocusOutside = (e: FocusEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDiagnosticoOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerOutside);
    document.addEventListener('focusin', handleFocusOutside);
    return () => {
      document.removeEventListener('mousedown', handlePointerOutside);
      document.removeEventListener('focusin', handleFocusOutside);
      clearCloseTimeout();
    };
  }, []);

  const focusMenuItem = (index: number) => {
    requestAnimationFrame(() => {
      itemRefs.current[index]?.focus();
    });
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setDiagnosticoOpen(true);
      focusMenuItem(0);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setDiagnosticoOpen(true);
      focusMenuItem(diagnosticoLinks.length - 1);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setDiagnosticoOpen(false);
    }
  };

  const handleItemKeyDown = (e: React.KeyboardEvent<HTMLAnchorElement>, index: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      focusMenuItem((index + 1) % diagnosticoLinks.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      focusMenuItem((index - 1 + diagnosticoLinks.length) % diagnosticoLinks.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      focusMenuItem(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      focusMenuItem(diagnosticoLinks.length - 1);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setDiagnosticoOpen(false);
      triggerRef.current?.focus();
    }
  };

  const handleMobileDrawerKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      setMobileMenuOpen(false);
      setMobileDiagnosticoOpen(false);
      mobileButtonRef.current?.focus();
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4 lg:gap-6 px-3 sm:px-6 lg:px-8 h-16 sm:h-20">
        {/* Brand (Logo links to Home /) */}
        <a
          href="/"
          className="whitespace-nowrap shrink-0 group focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#E30613] rounded-md"
          aria-label="N50.es Blowerdoor Test - Inicio"
        >
          <Logo className="h-9 sm:h-11 lg:h-12" />
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-slate-700">
          <a
            href="/ensayo-blower-door/"
            className="hover:text-[#E30613] focus-visible:text-[#E30613] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#E30613] rounded-sm transition-colors whitespace-nowrap shrink-0"
          >
            Ensayo Blower Door
          </a>
          <a
            href="/deteccion-fugas/"
            className="hover:text-[#E30613] focus-visible:text-[#E30613] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#E30613] rounded-sm transition-colors whitespace-nowrap shrink-0"
          >
            Detección de Fugas
          </a>

          {/* Dropdown: Diagnóstico */}
          <div
            ref={dropdownRef}
            className="relative shrink-0"
            onMouseEnter={openDesktopMenu}
            onMouseLeave={scheduleCloseDesktopMenu}
          >
            <button
              ref={triggerRef}
              type="button"
              aria-expanded={diagnosticoOpen}
              aria-haspopup="menu"
              aria-controls="menu-diagnostico-desktop"
              onClick={() => setDiagnosticoOpen((prev) => !prev)}
              onKeyDown={handleTriggerKeyDown}
              className={`inline-flex items-center gap-1 py-1 hover:text-[#E30613] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#E30613] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                diagnosticoOpen ? 'text-[#E30613]' : ''
              }`}
            >
              <span>Diagnóstico</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  diagnosticoOpen ? 'rotate-180 text-[#E30613]' : 'text-slate-500'
                }`}
              />
            </button>

            {diagnosticoOpen && (
              <div
                id="menu-diagnostico-desktop"
                role="menu"
                aria-label="Opciones de Diagnóstico"
                className="absolute left-0 top-full pt-2 z-50"
              >
                <div className="w-64 bg-white border border-slate-200 rounded-xl shadow-xl py-2">
                  {diagnosticoLinks.map((item, idx) => (
                    <a
                      key={item.href}
                      ref={(el) => {
                        itemRefs.current[idx] = el;
                      }}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setDiagnosticoOpen(false)}
                      onKeyDown={(e) => handleItemKeyDown(e, idx)}
                      className="block px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#E30613] focus:outline-hidden focus-visible:bg-slate-50 focus-visible:text-[#E30613] transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="/ensayo-estanqueidad-salas-cpd-extincion-gas/"
            className="hover:text-[#E30613] focus-visible:text-[#E30613] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#E30613] rounded-sm transition-colors whitespace-nowrap shrink-0"
          >
            Salas CPD y Extinción
          </a>
          <a
            href="/blog/"
            className="hover:text-[#E30613] focus-visible:text-[#E30613] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#E30613] rounded-sm transition-colors whitespace-nowrap shrink-0"
          >
            Blog
          </a>
          <a
            href="/contacto/"
            className="hover:text-[#E30613] focus-visible:text-[#E30613] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#E30613] rounded-sm transition-colors whitespace-nowrap shrink-0"
          >
            Contacto
          </a>
        </nav>

        {/* Primary Action */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <a
            href="/contacto/"
            className="inline-flex items-center gap-1 px-2.5 sm:px-4 py-2 text-xs md:text-sm font-semibold text-white bg-[#E30613] hover:bg-[#c30510] active:scale-[0.98] transition-all rounded-lg shadow-sm whitespace-nowrap shrink-0 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#142E43]"
          >
            <span className="sm:hidden">Presupuesto</span>
            <span className="hidden sm:inline">Pedir Presupuesto</span>
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          </a>

          {/* Mobile hamburger */}
          <button
            ref={mobileButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden shrink-0 w-10 h-10 flex items-center justify-center text-slate-700 hover:text-slate-900 hover:bg-slate-100 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#E30613] rounded-md cursor-pointer"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          onKeyDown={handleMobileDrawerKeyDown}
          className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 shadow-xl space-y-3"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col space-y-1.5 text-base font-medium text-slate-800">
            <a
              href="/ensayo-blower-door/"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-md hover:bg-slate-100 focus-visible:bg-slate-100 focus:outline-hidden transition-colors"
            >
              Ensayo Blower Door (ISO 9972)
            </a>
            <a
              href="/deteccion-fugas/"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-md hover:bg-slate-100 focus-visible:bg-slate-100 focus:outline-hidden transition-colors"
            >
              Detección de Fugas (Termografía)
            </a>

            {/* Mobile Submenu: Diagnóstico */}
            <div className="rounded-md">
              <button
                type="button"
                aria-expanded={mobileDiagnosticoOpen}
                aria-controls="menu-diagnostico-mobile"
                onClick={() => setMobileDiagnosticoOpen((prev) => !prev)}
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-md hover:bg-slate-100 focus-visible:bg-slate-100 focus:outline-hidden transition-colors text-left cursor-pointer"
              >
                <span className={mobileDiagnosticoOpen ? 'text-[#E30613] font-semibold' : ''}>
                  Diagnóstico
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    mobileDiagnosticoOpen ? 'rotate-180 text-[#E30613]' : 'text-slate-500'
                  }`}
                />
              </button>

              {mobileDiagnosticoOpen && (
                <div
                  id="menu-diagnostico-mobile"
                  className="mt-1 ml-3 pl-3 border-l border-slate-200 flex flex-col space-y-1"
                >
                  {diagnosticoLinks.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        setMobileDiagnosticoOpen(false);
                        setMobileMenuOpen(false);
                      }}
                      className="py-2 px-3 rounded-md text-sm text-slate-700 hover:bg-slate-100 hover:text-[#E30613] focus-visible:bg-slate-100 focus:outline-hidden transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="/ensayo-estanqueidad-salas-cpd-extincion-gas/"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-md hover:bg-slate-100 focus-visible:bg-slate-100 focus:outline-hidden transition-colors"
            >
              Salas CPD y Extinción
            </a>
            <a
              href="/blog/"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-md hover:bg-slate-100 focus-visible:bg-slate-100 focus:outline-hidden transition-colors font-semibold text-[#142E43]"
            >
              Blog Técnico
            </a>
            <a
              href="/contacto/"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-md hover:bg-slate-100 focus-visible:bg-slate-100 focus:outline-hidden transition-colors text-[#E30613] font-semibold"
            >
              Contacto y Presupuesto
            </a>
          </nav>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <a
              href="/contacto/"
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
