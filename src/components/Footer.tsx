import Link from "next/link";
import { whatsappUrl } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-[var(--line)] bg-[var(--bg-soft)]">
      <div className="container grid gap-10 py-12 lg:grid-cols-4">
        {/* Marca */}
        <div className="lg:col-span-1">
          <Link href="/" className="flex items-center gap-2" aria-label="Platafina inicio">
            <img
              src="/logo-joyas-sqp.jpg"
              alt=""
              className="h-10 w-10 rounded-full object-cover"
              aria-hidden="true"
            />
            <span className="text-xl font-medium" style={{ fontFamily: 'var(--font-display)' }}>Platafina</span>
          </Link>
          <p className="muted mt-4 text-sm leading-relaxed max-w-xs">
            Joyas de plata 925 artesanales, diseñadas y hechas en Chile. Envíos a todo el país.
          </p>
          <div className="flex gap-3 mt-6" aria-label="Redes sociales">
            <a href="https://instagram.com/joyas.sqp" target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm p-2" aria-label="Instagram @joyas.sqp">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm p-2" aria-label="WhatsApp">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
            </a>
            <a href="mailto:hola@platafina.cl" className="btn btn-ghost btn-sm p-2" aria-label="Email">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </a>
          </div>
        </div>

        {/* Navegación */}
        <nav aria-label="Navegación">
          <h3 className="font-semibold text-[var(--ink-soft)] mb-4" style={{ fontFamily: 'var(--font-display)', fontSize: '1rem' }}>Comprar</h3>
          <ul className="space-y-3 text-sm" role="list">
            <li><Link href="/catalogo" className="muted hover:text-[var(--ink)] transition-colors">Catálogo completo</Link></li>
            <li><Link href="/catalogo?categoria=anillos" className="muted hover:text-[var(--ink)] transition-colors">Anillos</Link></li>
            <li><Link href="/catalogo?categoria=collares" className="muted hover:text-[var(--ink)] transition-colors">Collares</Link></li>
            <li><Link href="/catalogo?categoria=aretes" className="muted hover:text-[var(--ink)] transition-colors">Aretes</Link></li>
            <li><Link href="/catalogo?categoria=pulseras" className="muted hover:text-[var(--ink)] transition-colors">Pulseras</Link></li>
            <li><Link href="/catalogo" className="text-[var(--accent)] hover:underline font-medium">Ver todo →</Link></li>
          </ul>
        </nav>

        {/* Ayuda */}
        <nav aria-label="Ayuda">
          <h3 className="font-semibold text-[var(--ink-soft)] mb-4" style={{ fontFamily: 'var(--font-display)', fontSize: '1rem' }}>Ayuda</h3>
          <ul className="space-y-3 text-sm" role="list">
            <li><Link href="/contacto" className="muted hover:text-[var(--ink)] transition-colors">Contacto</Link></li>
            <li><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="muted hover:text-[var(--ink)] transition-colors">WhatsApp</a></li>
            <li><Link href="/contacto" className="muted hover:text-[var(--ink)] transition-colors">Envíos y entregas</Link></li>
            <li><Link href="/contacto" className="muted hover:text-[var(--ink)] transition-colors">Cambios y devoluciones</Link></li>
            <li><Link href="/contacto" className="muted hover:text-[var(--ink)] transition-colors">Garantía</Link></li>
            <li><Link href="/contacto" className="muted hover:text-[var(--ink)] transition-colors">Preguntas frecuentes</Link></li>
          </ul>
        </nav>

        {/* Info contacto */}
        <address className="not-italic" aria-label="Información de contacto">
          <h3 className="font-semibold text-[var(--ink-soft)] mb-4" style={{ fontFamily: 'var(--font-display)', fontSize: '1rem' }}>Atención</h3>
          <ul className="space-y-3 text-sm muted" role="list">
            <li>Lunes a viernes · 9:00 a 18:00</li>
            <li>Sábado · 10:00 a 14:00</li>
            <li><a href="mailto:hola@platafina.cl" className="hover:text-[var(--ink)] transition-colors">hola@platafina.cl</a></li>
            <li>📍 Metro Laguna Sur (L5) · Santiago</li>
          </ul>
        </address>
      </div>

      {/* Copyright */}
      <div className="border-t border-[var(--line)] py-6 text-center text-xs muted">
        © {year} Platafina. Todos los derechos reservados.
      </div>
    </footer>
  );
}