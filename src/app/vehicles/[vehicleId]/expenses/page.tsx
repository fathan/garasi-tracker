'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ExpensesPage() {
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
        <h1 className="text-xl font-bold">Akumulasi Biaya Pemeliharaan</h1>
        
        <div className="w-full bg-white dark:bg-slate-900 rounded-xl p-6 text-center shadow-xl ring-1 ring-slate-200 dark:ring-slate-800 space-y-2">
          <p className="text-sm text-slate-500">Total Pengeluaran Tercatat</p>
          <div className="text-3xl font-black text-indigo-600">Rp 920.000</div>
        </div>
      </div>
    </div>
  );
}