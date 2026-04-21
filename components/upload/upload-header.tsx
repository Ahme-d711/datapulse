"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export const UploadHeader = () => {
  return (
    <div className="flex flex-col items-center text-center mb-20 px-4">
      <div className="inline-flex items-center rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] bg-slate-100 text-slate-500 border border-slate-200 mb-8">
        <Sparkles className="mr-2 h-3.5 w-3.5 fill-slate-300" />
        Quantum Engine Ready
      </div>
      
      <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-slate-900 mb-6 font-heading leading-[0.9]">
        Ignite Your <br />
        <span className="text-primary italic">Data Intelligence.</span>
      </h1>
      
      <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
        The ultimate monolithic engine for high-fidelity statistical exploration. 
        Deploy your CSV or Excel workspace to initiate the transition.
      </p>
    </div>
  );
};
