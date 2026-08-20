'use client';

import React, { useState } from 'react';
import { Car, Bike, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const [vehicles] = useState([
    { id: 'mobil', name: 'Mobil', plate: 'D 1234 ABC', model: 'Minibus / Avanza', icon: Car },
    { id: 'motor', name: 'Motor', plate: 'F 5678 XYZ', model: 'Sepeda Motor Solo', icon: Bike },
  ]);

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 flex flex-col items-center bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans">
      <div className="w-full max-w-xl flex flex-col items-center">
        <header className="flex flex-col items-center text-center mb-10 w-full">
          <h1 className="text-4xl font-black tracking-tight mb-2 bg-linear-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
            Garasi Harian
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Pilih kendaraan untuk mengelola perawatan dan data resminya.
          </p>
        </header>

        <div className="w-full space-y-4">
          {vehicles.map((v) => {
            const IconComp = v.icon;
            return (
              <Link 
                key={v.id} 
                href={`/vehicles/${v.id}/dashboard`}
                className="w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-xl p-6 shadow-xl ring-1 ring-slate-200/50 dark:ring-slate-800/80 flex items-center justify-between cursor-pointer hover:ring-indigo-500 hover:scale-[1.02] transition-all group"
              >
                <div className="flex items-center space-x-5">
                  <div className="p-4 bg-linear-to-br from-indigo-500 to-violet-600 text-white rounded-2xl shadow-md">
                    <IconComp size={32} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{v.name}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{v.plate} • {v.model}</p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-slate-400 group-hover:text-indigo-500 transition-colors" />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}