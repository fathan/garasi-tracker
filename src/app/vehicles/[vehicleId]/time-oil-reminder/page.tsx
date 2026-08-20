'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function TimeOilReminderPage() {
  const params = useParams();
  const vehicleId = params.vehicleId as string;

  return (
    <div className="min-h-screen pt-8 pb-16 px-4 flex flex-col items-center bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans">
      <div className="w-full max-w-xl flex flex-col items-center space-y-4">
        <div className="w-full flex items-center justify-between mb-2">
          <Link href={`/vehicles/${vehicleId}`} className="flex items-center text-sm font-semibold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-2xl">
            <ArrowLeft size={16} className="mr-2" /> Kembali
          </Link>
        </div>
        <h1 className="text-xl font-bold">Pengingat Oli (Berdasarkan Waktu)</h1>

        <div className="w-full bg-white dark:bg-slate-900 rounded-xl p-6 shadow-xl ring-1 ring-slate-200 dark:ring-slate-800 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-bold text-sm">Oli Mesin (Batas Waktu)</h3>
              <p className="text-xs text-slate-500">Batas maksimal 6 bulan</p>
            </div>
            <span className="text-xs bg-amber-50 text-amber-600 px-3 py-1 rounded-full font-bold">45 hari lagi</span>
          </div>
          <button className="w-full py-2.5 bg-amber-50 text-amber-600 rounded-xl font-bold text-sm flex items-center justify-center">
            <CheckCircle2 size={14} className="mr-1.5" /> Perbarui Waktu Ganti Oli Hari Ini
          </button>
        </div>
      </div>
    </div>
  );
}