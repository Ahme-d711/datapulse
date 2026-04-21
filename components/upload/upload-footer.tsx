"use client";

import React from "react";
import { BarChart3 } from "lucide-react";

export const UploadFooter = () => {
  return (
    <footer className="py-12 mt-20 relative z-10 border-t border-slate-100">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-slate-400">
          <div className="flex items-center gap-2">
             <span className="text-xs font-black uppercase tracking-widest font-heading text-slate-900">DataPulse Lab</span>
          </div>
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] font-heading">
            © {new Date().getFullYear()} DataPulse Platform. All structural metrics verified.
          </div>
          <div className="flex gap-6">
             <span className="text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:text-primary transition-colors">Documentation</span>
             <span className="text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:text-primary transition-colors">Privacy Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
