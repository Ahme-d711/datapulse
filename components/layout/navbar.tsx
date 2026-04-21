"use client";

import React from "react";
import Link from "next/link";
import { BarChart3 } from "lucide-react";
import { motion } from "framer-motion";

export const Navbar = () => {
  return (
    <header className="sticky top-6 z-50 w-full">
      <div className="container mx-auto px-6">
        <div className="bg-white/80 backdrop-blur-md flex h-20 items-center justify-between px-10 rounded-[2.5rem] border border-slate-200 shadow-sm">
          <Link href="/" className="flex items-center group">
            <span className="text-2xl font-black tracking-tighter text-slate-900 font-heading">
              DataPulse
            </span>
          </Link>

          <div className="flex items-center space-x-6">
            <div className="hidden md:flex items-center space-x-8 mr-4">
               <Link href="/dashboard" className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-primary transition-colors">Dashboard</Link>
               <Link href="/upload" className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-primary transition-colors">Analyzer</Link>
            </div>
            <div className="h-10 w-10 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center">
              <span className="text-[10px] font-bold text-primary">JD</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
