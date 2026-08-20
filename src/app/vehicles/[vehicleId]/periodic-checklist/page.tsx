'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckSquare, Square } from 'lucide-react';

export default function PeriodicChecklistPage() {
  const params = useParams();
  const vehicleId = params.vehicleId as string;

  const [checklist, setChecklist] = useState([
    { id: 1, item: 'Ganti Oli Mesin & Filter Oli', checked: true },
    { id: 2, item: 'Pembersihan Filter Udara', checked: true },
    { id: 3, item: 'Pengecekan Ketebalan Kampas Rem', checked: false },
    { id: 4, item: 'Pengecekan Tekanan & Rotasi Ban', checked: false },
  ]);

  const toggleCheck = (id: number) => {
    setChecklist(checklist.map(c => c.id === id ? { ...c, checked: !c.checked } : c));
  };

  return (
    <div className="min-h-screen pt-8 pb-16 px-4 flex flex-col items-center bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans">
      <div className="w-full max-w-xl flex flex-col items-center space-y-4">
        <div className="w-full flex items-center justify-between mb-2">
          <Link href={`/vehicles/${vehicleId}`} className="flex items-center text-sm font-semibold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-2xl">
            <ArrowLeft size={16} className="mr-2" /> Kembali
          </Link>
        </div>
        <h1 className="text-xl font-bold">Jadwal Perawatan Berkala</h1>

        <div className="w-full bg-white dark:bg-slate-900 rounded-xl p-5 shadow-xl ring-1 ring-slate-200 dark:ring-slate-800 space-y-3">
          {checklist.map((item) => (
            <div key={item.id} onClick={() => toggleCheck(item.id)} className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-center justify-between cursor-pointer">
              <div className="flex items-center space-x-3">
                {item.checked ? <CheckSquare size={18} className="text-indigo-600" /> : <Square size={18} className="text-slate-400" />}
                <span className={`text-sm font-semibold ${item.checked ? 'line-through text-slate-400' : ''}`}>{item.item}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}