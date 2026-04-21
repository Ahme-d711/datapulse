"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface AdvancedAnalysisProps {
  matrix: number[][];
  labels: string[];
  regression: {
    rSquared: string;
    adjRSquared: string;
    fStat: string;
    pValue: string;
    stdError: string;
  };
}

export const AdvancedAnalysis = ({
  matrix,
  labels,
  regression,
}: AdvancedAnalysisProps) => {
  const getCellColor = (value: number) => {
    if (value === 1) return "bg-primary text-primary-foreground";
    if (value > 0.8) return "bg-primary/80 text-primary-foreground";
    if (value === 1) return "bg-primary text-white";
    if (value > 0.8) return "bg-primary/90 text-white";
    if (value > 0.6) return "bg-primary/70 text-white";
    if (value > 0.4) return "bg-primary/20 text-slate-900";
    if (value > 0.2) return "bg-primary/10 text-slate-700";
    return "bg-slate-50 text-slate-400";
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
      <div className="lg:col-span-2">
        <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm h-full">
          <div className="p-8">
            <h3 className="text-xl font-black text-slate-900 font-heading">
              Correlation Matrix
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Visualizing linear relationships between selected key parameters.
            </p>
          </div>
          <div className="px-8 pb-8">
            <div className="grid grid-cols-5 gap-2 text-center items-center">
              <div />
              {labels.map((label) => (
                <div key={label} className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  {label}
                </div>
              ))}
              
              {matrix.map((row, i) => (
                <React.Fragment key={i}>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 text-left">
                    {labels[i]}
                  </div>
                  {row.map((val, j) => (
                    <div
                      key={j}
                      className={`h-14 flex items-center justify-center rounded-xl font-bold text-sm transition-all ${getCellColor(val)}`}
                    >
                      {val.toFixed(2)}
                    </div>
                  ))}
                </React.Fragment>
              ))}
            </div>
            
            <div className="mt-8 flex items-center justify-end gap-3 text-[10px] uppercase font-bold text-slate-300">
              <span>Low Correlation</span>
              <div className="flex gap-1 h-3">
                <div className="w-6 bg-slate-50 rounded" />
                <div className="w-6 bg-primary/40 rounded" />
                <div className="w-6 bg-primary/80 rounded" />
              </div>
              <span>High Correlation</span>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-1">
        <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm h-full">
          <div className="p-8">
            <h3 className="text-xl font-black text-slate-900 font-heading">
              Regression Metrics
            </h3>
            <p className="text-sm text-slate-500 mt-1">Model performance indicators.</p>
          </div>
          <div className="px-8 pb-8 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-primary/5 border border-primary/10">
                <span className="text-xs font-bold uppercase tracking-tight text-slate-500">R-Squared</span>
                <span className="text-2xl font-black text-primary font-heading tracking-tighter">{regression.rSquared}</span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50/50 border border-slate-100">
                <span className="text-xs font-bold uppercase tracking-tight text-slate-500">Adj. R²</span>
                <span className="text-2xl font-black text-slate-900 font-heading tracking-tighter">{regression.adjRSquared}</span>
              </div>
            </div>
            
            <Separator className="bg-slate-100" />
            
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-400 uppercase tracking-widest text-[9px]">F-Statistic</span>
                <span className="font-black text-slate-700">{regression.fStat}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-400 uppercase tracking-widest text-[9px]">P-Value (Prob)</span>
                <Badge variant="outline" className="text-[9px] font-bold h-5 uppercase bg-emerald-50 text-emerald-600 border-emerald-100">{regression.pValue}</Badge>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-400 uppercase tracking-widest text-[9px]">Standard Error</span>
                <span className="font-black text-slate-700">{regression.stdError}</span>
              </div>
            </div>
            
            <div className="pt-4">
               <p className="text-[9px] text-slate-300 font-medium leading-relaxed italic text-center">
                * Ordinary Least Squares (OLS) recursive optimization active
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
