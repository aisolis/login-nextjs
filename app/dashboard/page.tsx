'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Poppins } from 'next/font/google';

const poppins = Poppins({ weight: ['700'], subsets: ['latin'] });

function DashboardInner() {
  const params = useSearchParams();
  const role = params.get('role') || 'Usuario';

  return (
    <>
      {/* Top bar */}
      <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-zinc-200 bg-white/80 px-6 py-4 backdrop-blur">
        <Link href="/" className={`${poppins.className} text-2xl font-bold text-[#2F3356]`}>
          MegaEvent<span className="text-[#FF8A65]">.</span>
        </Link>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-medium">Alder Solís</div>
            <div className="text-xs text-zinc-500">{role}</div>
          </div>
          <Image
            src="/foto.png"
            alt="Avatar"
            width={40}
            height={40}
            className="rounded-xl object-cover"
          />
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-[240px_1fr_300px]">
        {/* Sidebar */}
        <aside className="hidden rounded-2xl border border-zinc-200 bg-white p-4 lg:block">
          <nav className="space-y-2">
            <div className="text-sm font-semibold text-zinc-500">Menú</div>
            <Link href="#" className="block rounded-xl px-3 py-2 text-zinc-700 hover:bg-zinc-50">
              Eventos
            </Link>
            <span className="block rounded-xl bg-zinc-900 px-3 py-2 text-white">{role}</span>
          </nav>
        </aside>

        {/* Content */}
        <section className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-0">
          <div className="flex items-center justify-between rounded-t-2xl bg-[#2F3356] px-6 py-5 text-white">
            <div className="flex items-center gap-4">
              <Image src="/foto.png" alt="Avatar" width={56} height={56} className="rounded-2xl border-2 border-white object-cover" />
              <div>
                <div className="text-lg font-semibold">Alder Solís</div>
                <div className="text-xs/6 text-white/80">Mixco, Guatemala</div>
              </div>
            </div>
            <div className="text-sm opacity-80">{role}</div>
          </div>

          <div className="grid gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <div className="text-xs font-medium text-zinc-500">Teléfono</div>
              <div className="mt-1 font-medium">+502 5477 9125</div>
            </div>
            <div>
              <div className="text-xs font-medium text-zinc-500">Correo Electrónico</div>
              <div className="mt-1 font-medium">alderi.solis@gmail.com</div>
            </div>
            <div>
              <div className="text-xs font-medium text-zinc-500">Estado</div>
              <div className="mt-1 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-emerald-700 ring-1 ring-emerald-200">Activo</div>
            </div>
          </div>
        </section>

        {/* Right rail */}
        <aside className="hidden rounded-2xl border border-zinc-200 bg-white p-4 lg:block">
          <div className="text-sm font-semibold text-zinc-700">Notificaciones</div>
          <p className="mt-2 text-sm text-zinc-500">Sin notificaciones</p>
        </aside>
      </main>
    </>
  );
}

export default function DashboardPage() {
  return (
    <div className="min-h-dvh w-full bg-zinc-100 text-zinc-900">
      <Suspense fallback={<div className="p-6 text-sm text-zinc-500">Cargando…</div>}>
        <DashboardInner />
      </Suspense>
    </div>
  );
}
