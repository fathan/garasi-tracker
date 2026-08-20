'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function DriverLicensePage() {
  const params = useParams();
  const vehicleId = params.vehicleId as string;

  const driverLicenses = [
    { id: 1, type: 'SIM A (Mobil)', number: '3212-xxxx-xxxx1', expiryDate: '2027-11-15' },
    { id: 2, type: 'SIM C (Motor)', number: '3212-xxxx-xxxx2', expiryDate: '2026-10-20' },
  ];

  return (
    <div className="min-h-screen pt-8 pb-16 px-4 flex flex-col items-center bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans">
      <div className="w-full max-w-xl flex flex-col items-center space-y-4">
        <div className="w-full flex items-center justify-between mb-2">
          <Link href={`/vehicles/${vehicleId}`} className="flex items-center text-sm font-semibold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-2xl">
            <ArrowLeft size={16} className="mr-2" /> Kembali
          </Link>
        </div>
        <h1 className="text-xl font-bold">Masa Berlaku SIM Pengemudi</h1>
        
        {driverLicenses.map((sim) => (
          <div key={sim.id} className="w-full bg-white dark:bg-slate-900 rounded-xl p-5 shadow-xl ring-1 ring-slate-200 dark:ring-slate-800 space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-bold text-sm">{sim.type}</span>
              <span className="text-xs bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-full font-bold">Exp: {sim.expiryDate}</span>
            </div>
            <p className="text-xs text-slate-500 font-mono">No: {sim.number}</p>
          </div>
        ))}
      </div>
    </div>
  );
}