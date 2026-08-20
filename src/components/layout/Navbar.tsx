'use client';

import { Car, Moon, Sun } from 'lucide-react';
import Link from 'next/link';

interface NavbarProps {
  plate?: string;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export default function Navbar({ plate, isDarkMode, onToggleTheme }: NavbarProps) {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl border-b border-slate-200/70 dark:border-slate-800/70 shadow-sm">
      <div className="w-full max-w-xl mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Logo & Judul Aplikasi */}
        <Link href="/dashboard" className="flex items-center space-x-2.5 group">
          <div className="p-2 bg-linear-to-br from-indigo-500 to-violet-600 text-white rounded-xl shadow-md group-hover:scale-105 transition-transform">
            <Car size={18} strokeWidth={2} />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-black tracking-tight text-slate-800 dark:text-slate-100">Garasi Harian</span>
            {plate && (
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">{plate}</span>
            )}
          </div>
        </Link>

        {/* Tombol Toggle Tema (Dark/Light Mode) */}
        <button 
          onClick={onToggleTheme}
          className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 ring-1 ring-slate-200 dark:ring-slate-700/60 text-slate-600 dark:text-slate-300 transition-colors"
          aria-label="Toggle Theme"
        >
          {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

      </div>
    </nav>
  );
}