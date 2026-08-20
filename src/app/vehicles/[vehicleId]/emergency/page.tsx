'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, PhoneCall } from 'lucide-react';

export default function EmergencyPage() {
  const params = useParams();
  const vehicleId = params.vehicleId as string;
  const towingNumber = vehicleId === 'mobil' ? '0811-2233-4455' : '0812-3344-5566';
  const insurance = vehicleId === 'mobil' ? 'PT Asuransi Mobilku (Polis: POL-987654)' : 'Asuransi Motor Aman (Polis: MOT-112233)';
  const docLocation = vehicleId === 'mobil' ? 'Brankas Kamar Utama (Laci Atas)' : 'Kotak Khusus Dokumen Kendaraan';

  return (
    <div className="min-h-screen pt-8 pb-16 px-4 flex flex-col items-center bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans">
      <div className="w-full max-w-xl flex flex-col items-center space-y-4">
        <div className="w-full flex items-center justify-between mb-2">
          <Link href={`/vehicles/${vehicleId}`} className="flex items-center text-sm font-semibold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-2xl">
            <ArrowLeft size={16} className="mr-2" /> Kembali
          </Link>
        </div>
        <h1 className="text-xl font-bold">Dokumen & Kontak Darurat</h1>
        
        <div className="w-full bg-white dark:bg-slate-900 rounded-xl p-5 shadow-xl ring-1 ring-slate-200 dark:ring-slate-800 space-y-4">
          <div className="p-4 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-xs uppercase font-bold text-rose-600">Layanan Towing / Derek</span>
              <p className="text-sm font-mono font-bold text-rose-500">{towingNumber}</p>
            </div>
            <a href={`tel:${towingNumber}`} className="p-3 bg-rose-600 text-white rounded-xl shadow-lg">
              <PhoneCall size={18} />
            </a>
          </div>

          <div className="p-4 bg-slate-100 dark:bg-slate-800/60 rounded-2xl space-y-1">
            <span className="text-xs uppercase font-bold text-slate-500">Asuransi Kendaraan</span>
            <p className="text-sm font-semibold">{insurance}</p>
          </div>

          <div className="p-4 bg-slate-100 dark:bg-slate-800/60 rounded-2xl space-y-1">
            <span className="text-xs uppercase font-bold text-slate-500">Lokasi Dokumen Fisik</span>
            <p className="text-sm font-semibold">📍 {docLocation}</p>
          </div>
        </div>
      </div>
    </div>
  );
}