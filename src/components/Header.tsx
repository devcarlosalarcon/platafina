import Link from "next/link";
import { whatsappUrl, formatCLP } from "@/lib/data";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--surface)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--surface)]/80">
      {/* Barra anuncio - estilo Instagram */}
      <div className="header-announcement">
        Envío gratis en pedidos sobre {formatCLP(50000)} a todo Chile 🇨🇱
      </div>

      <div className="container flex h-16 items-center justify-between gap-6">
        {/* Logo - imagen del Instagram @joyas.sqp */}
        <Link href="/" className="flex items-center gap-2" aria-label="Platafina inicio">
          <img
            src="/logo-joyas-sqp.jpg"
            alt=""
            className="h-10 w-10 rounded-full object-cover"
            aria-hidden="true"
          />
          <span className="text-xl font-medium tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>Platafina</span>
        </Link>

        {/* Navegación desktop */}
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex" aria-label="Navegación principal">
          <Link href="/" className="text-[var(--ink-soft)] hover:text-[var(--accent)] transition-colors">Inicio</Link>
          <Link href="/catalogo" className="text-[var(--ink-soft)] hover:text-[var(--accent)] transition-colors">Catálogo</Link>
          <Link href="/contacto" className="text-[var(--ink-soft)] hover:text-[var(--accent)] transition-colors">Contacto</Link>
        </nav>

        {/* Acciones: WhatsApp + menú móvil */}
        <div className="flex items-center gap-3">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm hidden sm:inline-flex"
            aria-label="Consultar por WhatsApp"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
            </svg>
            <span>Consultar</span>
          </a>

          {/* Menú móvil - details/summary nativo */}
          <details className="md:hidden">
            <summary className="btn btn-ghost btn-sm p-2" aria-label="Abrir menú">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </summary>
            <nav className="card absolute right-4 top-full mt-2 flex w-48 flex-col p-2 text-sm shadow-lg" aria-label="Navegación móvil">
              <Link href="/" className="rounded px-3 py-2 hover:bg-[var(--surface-soft)] transition-colors">Inicio</Link>
              <Link href="/catalogo" className="rounded px-3 py-2 hover:bg-[var(--surface-soft)] transition-colors">Catálogo</Link>
              <Link href="/contacto" className="rounded px-3 py-2 hover:bg-[var(--surface-soft)] transition-colors">Contacto</Link>
              <hr className="my-2 border-[var(--line)]" />
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm w-full justify-center"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                </svg>
                <span>Consultar por WhatsApp</span>
              </a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}