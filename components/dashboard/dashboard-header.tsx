"use client";

import React from "react";
import { motion } from "framer-motion";
import { Activity, Beaker, FileSpreadsheet } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface DashboardHeaderProps {
  datasetName: string;
  domain: "medical" | "engineering";
}

export const DashboardHeader = ({
  datasetName,
  domain,
}: DashboardHeaderProps) => {
  const Icon = domain === "medical" ? Beaker : Activity;

  return (
    <div className="mb-12">
      <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm">
        <div className="flex flex-col xl:flex-row">
          {/* Main Identity Block */}
          <div className="flex-1 p-8 md:p-10 border-b xl:border-b-0 xl:border-r border-slate-50">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
                   <FileSpreadsheet className="h-5 w-5" />
                </div>
                <div className="space-y-0.5">
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] font-heading">System / Identifier</p>
                   <h1 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900 font-heading">
                      {datasetName}
                   </h1>
                </div>
              </div>
              
              <div className="flex items-center gap-4 pt-2">
                <Badge className="bg-slate-50 text-slate-500 border-slate-200 px-3 py-1 rounded-lg font-bold text-[9px] uppercase tracking-widest flex items-center gap-2">
                  <Icon className="h-3 w-3" />
                  {domain === "medical" ? "Medical Intelligence" : "Engineering Systems"}
                </Badge>
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">
                  Cycle: {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })}.Alpha
                </span>
              </div>
            </div>
          </div>

          {/* System Health Indicators */}
          <div className="w-full xl:w-[450px] bg-slate-50/30 p-8 md:p-10 grid grid-cols-2 gap-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="h-1 w-4 bg-emerald-500 rounded-full" />
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em] font-heading">Reliability</p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black text-slate-900 tracking-tighter font-heading">99.2</span>
                <span className="text-emerald-500 text-xs font-bold font-heading">%</span>
              </div>
              <div className="h-1 w-full bg-slate-200 rounded-full overflow-hidden">
                 <div className="h-full w-[99%] bg-emerald-500 rounded-full" />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="h-1 w-4 bg-primary rounded-full" />
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em] font-heading">Synthetics</p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black text-slate-900 tracking-tighter font-heading">0.42</span>
                <span className="text-primary text-xs font-bold font-heading">ms</span>
              </div>
              <div className="h-1 w-full bg-slate-200 rounded-full overflow-hidden">
                 <div className="h-full w-[42%] bg-primary rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
