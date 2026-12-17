import Link from "next/link";
import { whatsappUrl } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-[var(--line)] bg-[var(--surface)]">
      <div className="container grid gap-8 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 font-bold">
            <span className="text-xl text-[var(--accent)]">✦</span> Platafina
          </div>
          <p className="muted mt-3 max-w-xs text-sm">
            Joyas de plata 925 artesanales, diseñadas y hechas en Chile. Envíos a todo el país.
          </p>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold">Navegación</h3>
          <div className="muted flex flex-col gap-2 text-sm">
            <Link href="/catalogo" className="hover:text-[var(--ink)]">Catálogo completo</Link>
            <Link href="/contacto" className="hover:text-[var(--ink)]">Contacto</Link>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)]">WhatsApp</a>
          </div>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold">Atención</h3>
          <p className="muted text-sm">Lunes a viernes · 9:00 a 18:00 (GMT-3)</p>
          <p className="muted mt-2 text-sm">hola@platafina.cl</p>
        </div>
      </div>
      <div className="container border-t border-[var(--line)] py-6 text-center text-xs text-[var(--muted)]">
        © {year} Platafina. Todos los derechos reservados.
      </div>
    </footer>
  );
}
