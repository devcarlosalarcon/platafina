import Link from "next/link";
import { whatsappUrl, formatCLP } from "@/lib/data";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--surface)]/95 backdrop-blur">
      <div className="bg-[var(--accent-strong)] py-1.5 text-center text-xs font-medium text-white">
        Envío gratis en pedidos sobre {formatCLP(50000)} a todo Chile
      </div>
      <div className="container flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-tight" aria-label="Platafina inicio">
          <span className="text-xl text-[var(--accent)]">✦</span>
          <span className="text-lg">Platafina</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium md:flex" aria-label="Navegación principal">
          <Link href="/" className="hover:text-[var(--accent)]">Inicio</Link>
          <Link href="/catalogo" className="hover:text-[var(--accent)]">Catálogo</Link>
          <Link href="/contacto" className="hover:text-[var(--accent)]">Contacto</Link>
        </nav>

        <div className="flex items-center gap-2">
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
            Consultar
          </a>
          <details className="md:hidden">
            <summary className="cursor-pointer rounded-lg border border-[var(--line)] px-3 py-2 text-sm">Menú</summary>
            <nav className="card absolute right-4 mt-2 flex w-40 flex-col p-2 text-sm" aria-label="Navegación móvil">
              <Link href="/" className="rounded px-3 py-2 hover:bg-[var(--surface-soft)]">Inicio</Link>
              <Link href="/catalogo" className="rounded px-3 py-2 hover:bg-[var(--surface-soft)]">Catálogo</Link>
              <Link href="/contacto" className="rounded px-3 py-2 hover:bg-[var(--surface-soft)]">Contacto</Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
