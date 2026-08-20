'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowLeft, FileText, Gauge, ClipboardList, Stethoscope, 
  Clock, CheckSquare, History, Wallet, CreditCard, ShieldAlert, ChevronRight 
} from 'lucide-react';

export default function VehicleDetailPage() {
  const params = useParams();
  const vehicleId = params.vehicleId as string; // 'mobil' atau 'motor'
  
  const vehicleName = vehicleId === 'mobil' ? 'Mobil' : 'Motor';
  const plate = vehicleId === 'mobil' ? 'D 1234 ABC' : 'F 5678 XYZ';

  const modules = [
    { id: 'official-detail', title: 'Detail Resmi', desc: 'STNK, BPKB, Plat, No. Rangka & Mesin', icon: FileText, gradient: 'from-blue-500 to-cyan-500', href: `/vehicles/${vehicleId}/official-detail` },
    { id: 'odometer-log', title: 'Pembaruan Odometer', desc: 'Catat kilometer kendaraan saat ini', icon: Gauge, gradient: 'from-emerald-500 to-teal-500', href: `/vehicles/${vehicleId}/odometer-form` },
    { id: 'spareparts', title: 'Umur & Status Sparepart', desc: 'Kesehatan komponen, estimasi habis & biaya', icon: ClipboardList, gradient: 'from-violet-500 to-purple-500', href: `/vehicles/${vehicleId}/spareparts` },
    { id: 'troubleshoot-log', title: 'Detektor Gejala Masalah', desc: 'Catat keluhan dan gejala kejanggalan mesin', icon: Stethoscope, gradient: 'from-rose-500 to-pink-600', href: `/vehicles/${vehicleId}/troubleshoot-log` },
    { id: 'time-oil-reminder', title: 'Pengingat Oli (Berdasarkan Waktu)', desc: 'Batasan bulan ganti oli mesin kendaraan', icon: Clock, gradient: 'from-amber-500 to-yellow-600', href: `/vehicles/${vehicleId}/time-oil-reminder` },
    { id: 'periodic-checklist', title: 'Jadwal Perawatan Berkala', desc: 'Daftar periksa interaktif servis rutin', icon: CheckSquare, gradient: 'from-orange-500 to-red-500', href: `/vehicles/${vehicleId}/periodic-checklist` },
    { id: 'services', title: 'Riwayat & Log Servis', desc: 'Arsip digital penggantian dan mekanik', icon: History, gradient: 'from-pink-500 to-rose-500', href: `/vehicles/${vehicleId}/services` },
    { id: 'expenses', title: 'Catat Biaya & Pengeluaran', desc: 'Rekapitulasi total biaya pemeliharaan', icon: Wallet, gradient: 'from-indigo-500 to-blue-600', href: `/vehicles/${vehicleId}/expenses` },
    { id: 'driver-license', title: 'Pengingat SIM & Dokumen', desc: 'Hitung mundur masa berlaku SIM pengendara', icon: CreditCard, gradient: 'from-teal-500 to-emerald-600', href: `/vehicles/${vehicleId}/driver-license` },
    { id: 'emergency', title: 'Dokumen & Kontak Darurat', desc: 'Nomor towing, asuransi, dan lokasi dokumen', icon: ShieldAlert, gradient: 'from-rose-500 to-red-600', href: `/vehicles/${vehicleId}/emergency` },
  ];

  return (
    <div className="min-h-screen pt-8 pb-16 px-4 flex flex-col items-center bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans">
      <div className="w-full max-w-xl flex flex-col items-center space-y-6">
        
        <div className="w-full flex items-center justify-between mb-6">
          <Link 
            href="/dashboard"
            className="flex items-center text-sm font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-4 py-2.5 rounded-2xl border border-indigo-200 dark:border-indigo-500/20"
          >
            <ArrowLeft size={16} className="mr-2" /> Kembali ke Dashboard
          </Link>
        </div>

        <div className="text-center mb-4">
          <h1 className="text-3xl font-black capitalize bg-linear-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
            Manajemen {vehicleName}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Plat Nomor: {plate}</p>
        </div>

        <div className="w-full grid grid-cols-1 gap-3.5">
          {modules.map((m) => {
            const IconComp = m.icon;
            return (
              <Link 
                key={m.id}
                href={m.href}
                className="w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-xl p-4 shadow-xl ring-1 ring-slate-200/50 dark:ring-slate-800/80 flex items-center justify-between cursor-pointer hover:ring-2 hover:ring-indigo-500 transition-all group"
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-3.5 bg-linear-to-br ${m.gradient} text-white rounded-2xl shadow-md`}>
                    <IconComp size={22} strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold tracking-wide group-hover:text-indigo-400">{m.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{m.desc}</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-slate-400" />
              </Link>
            );
          })}
        </div>

      </div>
    </div>
  );
}