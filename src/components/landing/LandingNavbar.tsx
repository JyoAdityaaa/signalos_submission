"use client";

import Link from 'next/link';
import { Zap, ArrowRight } from 'lucide-react';

export function LandingNavbar() {
  return (
    <nav className="fixed top-0 w-full z-40 bg-white/80 backdrop-blur-xl border-b border-slate-200/40">
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500/30 to-violet-600/20 border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.15)]">
              <Zap className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <span className="font-black text-xl tracking-tight bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
                SignalOS
              </span>
              <div className="text-[9px] text-indigo-600/70 font-bold tracking-[0.2em] uppercase leading-none -mt-0.5">
                Convergence Engine
              </div>
            </div>
          </div>

          {/* CTA */}
          <Link
            href="/dashboard"
            className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl transition-colors shadow-lg shadow-indigo-500/20"
          >
            Open Platform
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
