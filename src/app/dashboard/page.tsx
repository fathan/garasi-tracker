'use client';

import React from 'react';
import { Car, Bike, ChevronRight, BarChart3, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const vehicles = [
    { id: 'mobil', name: 'Mobil', plate: 'D 1234 ABC', model: 'Minibus / Avanza', icon: Car, stnkDaysLeft: 22 },
    { id: 'motor', name: 'Motor', plate: 'F 5678 XYZ', model: 'Sepeda Motor Solo', icon: Bike, stnkDaysLeft: 215 },
  ];

  return (
    <div className="w-full min-h-screen py-8 px-4 flex flex-col items-center font-sans">
      <div className="w-full max-w-xl flex flex-col items-center space-y-6">
        
        {/* Header Dashboard */}
        <header className="flex flex-col items-center text-center w-full">
          <h1 className="text-3xl font-black tracking-tight mb-1 bg-linear-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
            Garasi Harian
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Pilih kendaraan untuk mengelola pemeliharaan dan data resminya.
          </p>
        </header>

        {/* Daftar Kartu Kendaraan */}
        <div className="w-full space-y-4">
          {vehicles.map((v) => {
            const IconComp = v.icon;
            return (
              <Link 
                key={v.id} 
                href={`/vehicles/${v.id}`}
                className="w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-xl p-6 shadow-xl ring-1 ring-slate-200/50 dark:ring-slate-800/80 flex items-center justify-between cursor-pointer hover:ring-indigo-500 hover:scale-[1.02] transition-all group"
              >
                <div className="flex items-center space-x-5">
                  <div className="p-4 bg-linear-to-br from-indigo-500 to-violet-600 text-white rounded-2xl shadow-md">
                    <IconComp size={32} strokeWidth={1.5} />
                  </div>
                  <div className="text-left">
                    <h2 className="text-xl font-bold">{v.name}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{v.plate} • {v.model}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-500/20 hidden xs:inline-block">
                    Kelola
                  </span>
                  <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    <ChevronRight size={18} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Widget Grafik Biaya Servis Keseluruhan (6 Bulan) */}
        <section className="w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-xl p-6 shadow-xl ring-1 ring-slate-200/50 dark:ring-slate-800/80 space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <BarChart3 size={16} className="text-indigo-600 dark:text-indigo-400" />
              <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Grafik Biaya Servis (6 Bulan)</span>
            </div>
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">Total: Rp 920rb</span>
          </div>

          <div className="w-full h-36 flex items-end justify-between px-2 pt-6 pb-2 border-b border-slate-200 dark:border-slate-800">
            {[
              { month: 'Mar', height: '60%' },
              { month: 'Apr', height: '10%' },
              { month: 'Mei', height: '35%' },
              { month: 'Jun', height: '10%' },
              { month: 'Jul', height: '25%' },
              { month: 'Agu', height: '85%' },
            ].map((bar, i) => (
              <div key={i} className="flex flex-col items-center space-y-2">
                <div className="w-7 bg-slate-200 dark:bg-slate-800/80 rounded-t-xl h-full flex items-end p-1">
                  <div className="w-full bg-linear-to-t from-indigo-600 to-violet-500 rounded-t-lg" style={{ height: bar.height }} />
                </div>
                <span className="text-xs font-bold text-slate-500">{bar.month}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Smart Alert Banner */}
        <section className="w-full bg-linear-to-r from-amber-500/10 to-rose-500/10 border border-amber-500/20 rounded-xl p-4 flex items-start space-x-3 shadow-md">
          <AlertCircle size={20} className="text-amber-500 shrink-0 mt-0.5" />
          <div className="text-xs space-y-0.5">
            <strong className="font-bold text-amber-600 dark:text-amber-300">Peringatan Garasi!</strong>
            <p className="text-slate-600 dark:text-slate-300">
              Pajak STNK mobil akan segera jatuh tempo. Periksa kembali jadwal perawatan berkala di masing-masing kendaraan.
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}