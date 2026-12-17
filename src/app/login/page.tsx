import { login, signup } from "./actions";
import Link from "next/link";

export default async function Login({ searchParams }: { searchParams: Promise<{ next?: string; error?: string; ok?: string }> }) {
  const params = await searchParams;
  return (
    <div className="container max-w-md py-16">
      <Link href="/" className="muted text-sm hover:underline">← Volver al sitio</Link>
      <h1 className="mt-6 text-3xl font-extrabold tracking-tight">Panel de administración</h1>
      <p className="muted mt-2 text-sm">Ingresa con tu cuenta para administrar productos y fotos.</p>

      {params.error && <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{params.error}</p>}
      {params.ok && <p className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">{params.ok}</p>}

      <form className="card mt-8 space-y-4 p-6">
        <input type="hidden" name="next" value={params.next || "/admin"} />
        <div>
          <label className="mb-1 block text-sm font-medium">Correo</label>
          <input name="email" type="email" required className="input" placeholder="tu@correo.com" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Contraseña</label>
          <input name="password" type="password" required minLength={6} className="input" placeholder="••••••••" />
        </div>
        <div className="flex gap-3 pt-2">
          <button formAction={login} className="btn btn-primary flex-1">Ingresar</button>
          <button formAction={signup} className="btn btn-outline flex-1">Crear cuenta</button>
        </div>
      </form>
      <p className="muted mt-4 text-xs">La primera vez usa “Crear cuenta” con tu correo; confirma el email si Supabase lo exige.</p>
    </div>
  );
}
