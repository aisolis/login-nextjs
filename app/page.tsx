'use client';

import Link from "next/link";
import { Poppins } from "next/font/google";

const poppins = Poppins({ weight: ["700"], subsets: ["latin"] });

export default function Home() {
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

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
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
                className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 shadow-sm outline-none focus:border-transparent focus:ring-2 focus:ring-[#2F3356]"
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-2xl bg-[#353A61] px-4 py-3 text-white font-medium shadow-sm hover:bg-[#2F3356] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2F3356]"
            >
              Acceder a la plataforma
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
