"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Stethoscope, Cog, LucideIcon, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Module {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const MODULES: Module[] = [
  {
    id: "medical",
    title: "Medical Analysis",
    description:
      "Tailored for clinical trials, patient data, and healthcare metrics.",
    icon: Stethoscope,
  },
  {
    id: "engineering",
    title: "Engineering Analysis",
    description:
      "Optimized for mechanical data, stress tests, and process optimization.",
    icon: Cog,
  },
];

interface ModuleSelectorProps {
  selectedModule: string | null;
  onSelect: (id: string) => void;
}

export const ModuleSelector = ({
  selectedModule,
  onSelect,
}: ModuleSelectorProps) => {
  return (
    <div className="mb-24 pt-8">
      <h2 className="text-xs font-black uppercase tracking-[0.4em] mb-10 text-slate-400 font-heading text-center">
        Deployment Architecture / <span className="text-slate-300 text-[10px]">Logical Clusters</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto px-4">
        {MODULES.map((module) => {
          const isSelected = selectedModule === module.id;
          const Icon = module.icon;

          return (
            <div
              key={module.id}
              className="relative cursor-pointer group"
              onClick={() => onSelect(module.id)}
            >
              <div className={cn(
                "rounded-[2.5rem] p-1 transition-all duration-300 border overflow-hidden",
                isSelected 
                  ? "bg-primary border-primary shadow-lg shadow-primary/20" 
                  : "bg-white border-slate-200 hover:border-slate-300"
              )}>
                <div className="bg-slate-50/50 rounded-[2.3rem] p-8 md:p-10 relative overflow-hidden h-full">
                  <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6">
                    <div
                      className={cn(
                        "h-16 w-16 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-sm shrink-0",
                        isSelected
                          ? "bg-white text-primary scale-110"
                          : "bg-white text-primary border border-slate-100"
                      )}
                    >
                      <Icon className="h-8 w-8" />
                    </div>
                    <div className="space-y-2 flex-1">
                      <h3 className={cn(
                        "text-2xl font-black font-heading tracking-tighter transition-colors duration-300",
                        isSelected ? "text-white" : "text-slate-900"
                      )}>
                        {module.title}
                      </h3>
                      <p className={cn(
                        "text-sm font-medium leading-relaxed transition-colors",
                        isSelected ? "text-white/70" : "text-slate-500"
                      )}>
                        {module.description}
                      </p>
                      
                      <div className="pt-4">
                         <div className={cn(
                           "inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border text-[9px] font-bold uppercase tracking-[0.2em] transition-all duration-300",
                           isSelected ? "bg-white/20 border-white/20 text-white" : "bg-white border-slate-200 text-slate-400 group-hover:border-slate-300"
                         )}>
                            {isSelected ? (
                              <>
                                <CheckCircle2 className="h-3 w-3" />
                                Sequence Activated
                              </>
                            ) : (
                              "Select Cluster"
                            )}
                         </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
