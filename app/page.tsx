'use client';

import Link from "next/link";
import { Poppins } from "next/font/google";
import { useState } from "react";
import { useRouter } from "next/navigation";

const poppins = Poppins({ weight: ["700"], subsets: ["latin"] });

// Exponer la URL del microservicio vía variable pública
const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:3000';

export default function Home() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const resp = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usr: email, pdw: password }),
      });

      if (!resp.ok) {
        const text = await resp.text().catch(() => '');
        throw new Error(text || `Error ${resp.status}`);
      }

      const data = await resp.json();
      // Se espera la forma { token, user }
      const { token, user } = data || {};
      if (!token || !user) {
        throw new Error('Respuesta inválida del servidor de autenticación');
      }

      // Guardar en almacenamiento local para reutilizar
      try {
        localStorage.setItem('authToken', token);
        localStorage.setItem('authUser', JSON.stringify(user));
      } catch {}

      // Determinar el rol legible para UI y redirect
      const rolNombre: string = user?.rol?.nombre || user?.rol?.name || user?.role?.name || '';
      // Normalizar algunas variantes esperadas
      const roleMap: Record<string, string> = {
        'Administrador': 'Administrador',
        'ADMINISTRADOR': 'Administrador',
        'admin': 'Administrador',
        'Organizador': 'Organizador',
        'ORGANIZADOR': 'Organizador',
        'organizer': 'Organizador',
        'Cliente': 'Cliente',
        'CLIENTE': 'Cliente',
        'usuario': 'Cliente',
        'Usuario': 'Cliente',
      };
      const normalizedRole = roleMap[rolNombre] || rolNombre || 'Cliente';

      // Redirigir a dashboard según rol
      const pathByRole: Record<string, string> = {
        'Administrador': '/admin',
        'Organizador': '/organizador',
        'Cliente': '/cliente',
      };
      const target = pathByRole[normalizedRole] || '/cliente';
      router.push(target);
    } catch (err: any) {
      setError(err?.message || 'No se pudo iniciar sesión');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-dvh w-full bg-[url('/background.png')] bg-no-repeat bg-cover bg-center flex items-center justify-center p-4">
      {/* Capa sutil para contraste sobre fondo claro */}
      <div className="absolute inset-0 bg-white/40 pointer-events-none" />

      <main className="relative z-10 w-full max-w-md">
        <section className="rounded-2xl bg-white/90 backdrop-blur-md shadow-xl ring-1 ring-black/5 p-6 sm:p-8">
          <header className="mb-6 text-center">
            <h1 className={`${poppins.className} text-[48px] leading-[100%] tracking-[0] font-bold text-[#2F3356]`}>
              MegaEvent<span className="text-[#FF8A65]">.</span>
            </h1>
          </header>

          <form className="space-y-4" onSubmit={onSubmit}>
            <div className="space-y-1.5 text-left">
              <label htmlFor="email" className="block text-sm font-medium text-zinc-700">
                Correo electrónico
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="tu@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 shadow-sm outline-none focus:border-transparent focus:ring-2 focus:ring-[#2F3356]"
              />
            </div>

            <div className="space-y-1.5 text-left">
              <label htmlFor="password" className="block text-sm font-medium text-zinc-700">
                Contraseña
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 shadow-sm outline-none focus:border-transparent focus:ring-2 focus:ring-[#2F3356]"
              />
            </div>

            {error && (
              <p className="text-sm text-red-600">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full rounded-2xl bg-[#353A61] px-4 py-3 text-white font-medium shadow-sm hover:bg-[#2F3356] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2F3356] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Ingresando…' : 'Acceder a la plataforma'}
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
