'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Plus } from 'lucide-react';

export default function TroubleshootPage() {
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
        <h1 className="text-xl font-bold">Detektor Gejala Masalah</h1>

        <div className="w-full bg-white dark:bg-slate-900 rounded-xl p-5 shadow-xl ring-1 ring-slate-200 dark:ring-slate-800 space-y-3">
          <input 
            type="text" 
            placeholder="Catat keluhan baru..." 
            className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-sm focus:outline-none"
          />
          <button className="w-full py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm flex items-center justify-center">
            <Plus size={14} className="mr-1.5" /> Simpan Keluhan
          </button>
        </div>
      </div>
    </div>
  );
}