'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, FileText, Camera, Fuel, Hash, Info, AlertCircle, Car, Bike } from 'lucide-react';

export default function OfficialDetailPage() {
  const params = useParams();
  const vehicleId = params.vehicleId as string;

  const vehicleData = vehicleId === 'mobil' ? {
    plate: 'D 1234 ABC',
    color: 'Hitam Metalik',
    year: '2022',
    stnkDate: '2026-09-12',
    vin: 'MHAFB123456789',
    engineNo: 'B123E-456789',
    model: 'Minibus / Avanza',
    cc: '1500 cc',
    fuel: 'Bensin',
    owner: 'Budi Santoso',
  } : {
    plate: 'F 5678 XYZ',
    color: 'Putih Mutiara',
    year: '2024',
    stnkDate: '2027-03-24',
    vin: 'MH1JM3456789',
    engineNo: 'JM34E-987654',
    model: 'Sepeda Motor Solo',
    cc: '160 cc',
    fuel: 'Bensin',
    owner: 'Budi Santoso',
  };

  const [vehicleImage, setVehicleImage] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setVehicleImage(imageUrl);
    }
  };

  return (
    <div className="min-h-screen pt-8 pb-16 px-4 flex flex-col items-center bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans">
      <div className="w-full max-w-xl flex flex-col items-center space-y-6">
        
        {/* Tombol Kembali */}
        <div className="w-full flex items-center justify-between mb-2">
          <Link href={`/vehicles/${vehicleId}`} className="flex items-center text-sm font-semibold text-indigo-600 bg-indigo-50 dark:bg-indigo-500/10 px-4 py-2 rounded-2xl">
            <ArrowLeft size={16} className="mr-2" /> Kembali
          </Link>
        </div>

        {/* Kotak Unggah Foto Kendaraan */}
        <section className="w-full bg-white/80 dark:bg-slate-900/85 backdrop-blur-xl rounded-xl shadow-xl ring-1 ring-slate-200/50 dark:ring-slate-800/80 p-4 flex flex-col items-center">
          <div className="w-full h-48 rounded-2xl bg-slate-100 dark:bg-slate-800 overflow-hidden relative flex items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-700">
            {vehicleImage ? (
              <img src={vehicleImage} alt="Kendaraan" className="w-full h-full object-cover" />
            ) : (
              <div className="flex flex-col items-center text-slate-400">
                {vehicleId === 'mobil' ? <Car size={48} strokeWidth={1} /> : <Bike size={48} strokeWidth={1} />}
                <span className="text-sm mt-2 font-medium">Belum ada foto kendaraan</span>
              </div>
            )}
            
            <label className="absolute bottom-3 right-3 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-xl text-sm font-semibold shadow-lg cursor-pointer flex items-center transition-transform active:scale-95">
              <Camera size={14} className="mr-1.5" /> Unggah Foto
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          </div>
        </section>

        {/* Informasi Detail Dokumen Resmi */}
        <section className="w-full bg-white/80 dark:bg-slate-900/85 backdrop-blur-xl rounded-xl shadow-xl ring-1 ring-slate-200/50 dark:ring-slate-800/80 p-6 flex flex-col items-center text-center">
          <div className="flex items-center space-x-2 text-sm font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-4">
            <FileText size={14} />
            <span>Dokumen Resmi STNK / BPKB</span>
          </div>
          
          <div className="text-2xl font-black tracking-wider bg-slate-100 dark:bg-slate-800 px-8 py-3 rounded-2xl mb-5 border border-slate-200 dark:border-slate-700">
            {vehicleData.plate}
          </div>

          <div className="w-full grid grid-cols-2 gap-3 text-sm mb-4">
            <div className="flex flex-col p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-left">
              <span className="text-slate-500 dark:text-slate-400 text-xs uppercase">Pemilik</span>
              <span className="font-semibold">{vehicleData.owner}</span>
            </div>
            <div className="flex flex-col p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-left">
              <span className="text-slate-500 dark:text-slate-400 text-xs uppercase">Model / Tipe</span>
              <span className="font-semibold">{vehicleData.model}</span>
            </div>
            <div className="flex flex-col p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-left">
              <span className="text-slate-500 dark:text-slate-400 text-xs uppercase">Warna</span>
              <span className="font-semibold">{vehicleData.color}</span>
            </div>
            <div className="flex flex-col p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-left">
              <span className="text-slate-500 dark:text-slate-400 text-xs uppercase">Tahun</span>
              <span className="font-semibold">{vehicleData.year}</span>
            </div>
            <div className="flex flex-col p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-left">
              <span className="text-slate-500 dark:text-slate-400 text-xs uppercase">Bahan Bakar</span>
              <span className="font-semibold flex items-center"><Fuel size={12} className="mr-1"/> {vehicleData.fuel}</span>
            </div>
            <div className="flex flex-col p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-left">
              <span className="text-slate-500 dark:text-slate-400 text-xs uppercase">Kapasitas</span>
              <span className="font-semibold">{vehicleData.cc}</span>
            </div>
          </div>

          <div className="w-full p-4 bg-indigo-50 dark:bg-slate-800 rounded-2xl space-y-2 mb-4 border border-indigo-200 dark:border-indigo-500/20">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500 dark:text-slate-400 flex items-center"><Hash size={12} className="mr-1"/> No. Rangka:</span>
              <span className="font-mono font-bold text-xs">{vehicleData.vin}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500 dark:text-slate-400 flex items-center"><Info size={12} className="mr-1"/> No. Mesin:</span>
              <span className="font-mono font-bold text-xs">{vehicleData.engineNo}</span>
            </div>
          </div>

          <div className="w-full p-3 rounded-2xl flex items-center justify-between text-sm font-medium bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-500/20">
            <span className="flex items-center font-bold">
              <AlertCircle size={14} className="mr-1.5" /> Pajak STNK: {vehicleData.stnkDate}
            </span>
            <span>Aktif</span>
          </div>
        </section>

      </div>
    </div>
  );
}