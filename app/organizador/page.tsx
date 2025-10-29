'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Poppins } from 'next/font/google';

const poppins = Poppins({ weight: ['700'], subsets: ['latin'] });

type User = {
  id_usuario?: number;
  nombre?: string;
  email?: string;
  id_rol?: number;
  rol?: { id_rol?: number; nombre?: string };
};

export default function OrganizerPage() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const u = localStorage.getItem('authUser');
      if (u) setUser(JSON.parse(u));
    } catch {}
  }, []);

  const role = 'Organizador';

  return (
    <div className="min-h-dvh w-full bg-zinc-100 text-zinc-900">
      <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-zinc-200 bg-white/80 px-6 py-4 backdrop-blur">
        <Link href="/" className={`${poppins.className} text-2xl font-bold text-[#2F3356]`}>
          MegaEvent<span className="text-[#FF8A65]">.</span>
        </Link>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-medium">{user?.nombre || 'Usuario'}</div>
            <div className="text-xs text-zinc-500">{role}</div>
          </div>
          <Image src="/foto.png" alt="Avatar" width={40} height={40} className="rounded-xl object-cover" />
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-8">
        <h1 className="text-2xl font-semibold">Panel de Organizador</h1>
        <p className="mt-2 text-zinc-600">Aquí podrás crear y gestionar eventos.</p>
        <div className="mt-6">
          <Link href="/" className="inline-flex rounded-xl bg-[#353A61] px-4 py-2 text-white hover:bg-[#2F3356]">Cerrar sesión</Link>
        </div>
      </main>
    </div>
  );
}
