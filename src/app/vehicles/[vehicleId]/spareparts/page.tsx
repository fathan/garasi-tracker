'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function SparepartsPage() {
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
        <h1 className="text-xl font-bold">Status Umur Sparepart ({vehicleId.toUpperCase()})</h1>
        
        {/* Contoh Kartu Sparepart */}
        <div className="w-full bg-white dark:bg-slate-900 rounded-xl p-5 shadow-xl ring-1 ring-slate-200 dark:ring-slate-800 space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="font-bold">Oli Mesin</h3>
            <span className="text-xs bg-emerald-100 text-emerald-600 px-2.5 py-1 rounded-full font-bold">Sisa 3.500 KM</span>
          </div>
          <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 w-2/3" />
          </div>
        </div>
      </div>
    </div>
  );
}