'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Gauge } from 'lucide-react';

export default function OdometerFormPage() {
  const params = useParams();
  const vehicleId = params.vehicleId as string;
  const [odometer, setOdometer] = useState(vehicleId === 'mobil' ? 48000 : 14500);

  return (
    <div className="min-h-screen pt-8 pb-16 px-4 flex flex-col items-center bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans">
      <div className="w-full max-w-xl flex flex-col items-center space-y-4">
        <div className="w-full flex items-center justify-between mb-2">
          <Link href={`/vehicles/${vehicleId}`} className="flex items-center text-sm font-semibold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-2xl">
            <ArrowLeft size={16} className="mr-2" /> Kembali
          </Link>
        </div>
        
        <section className="w-full bg-white dark:bg-slate-900 rounded-xl shadow-xl ring-1 ring-slate-200 dark:ring-slate-800 p-8 flex flex-col items-center text-center space-y-6">
          <div className="p-4 bg-emerald-500 text-white rounded-2xl shadow-md">
            <Gauge size={36} strokeWidth={1.5} />
          </div>
          <div>
            <h3 className="text-lg font-bold">Perbarui Jarak Tempuh</h3>
            <p className="text-xs text-slate-500 mt-1">Masukkan angka odometer terbaru</p>
          </div>

          <div className="flex items-baseline justify-center space-x-2">
            <input 
              type="number" 
              value={odometer}
              onChange={(e) => setOdometer(Number(e.target.value))}
              className="text-4xl font-extrabold bg-transparent border-b-2 border-dashed border-slate-300 text-center focus:outline-none w-48 pb-2 text-indigo-600"
            />
            <span className="text-lg font-semibold text-slate-500">KM</span>
          </div>

          <button className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-lg">
            Simpan Perubahan Odometer
          </button>
        </section>
      </div>
    </div>
  );
}