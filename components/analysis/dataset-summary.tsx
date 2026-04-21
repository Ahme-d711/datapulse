"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LayoutGrid, FileSpreadsheet, Database } from "lucide-react";

interface DatasetSummaryProps {
  rowCount: number;
  colCount: number;
  columns: string[];
}

export const DatasetSummary = ({
  rowCount,
  colCount,
  columns,
}: DatasetSummaryProps) => {
  return (
    <div className="bg-white rounded-[2rem] border border-slate-200 p-2 shadow-sm overflow-hidden mb-12">
      <div className="bg-slate-50/50 rounded-[1.8rem] px-8 py-6 flex flex-wrap items-center justify-between gap-8 sm:gap-12">
        <div className="flex items-center gap-6">
          <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
            <Database className="h-7 w-7" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">
              Sequence Volume
            </p>
            <h3 className="text-3xl font-black text-slate-900 tracking-tighter font-heading">
              {rowCount.toLocaleString()}<span className="text-primary text-xs ml-1 italic opacity-60">Rows</span>
            </h3>
          </div>
        </div>

        <div className="h-12 w-[1px] bg-slate-200 hidden md:block" />

        <div className="flex items-center gap-6">
          <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 border border-indigo-200">
            <LayoutGrid className="h-7 w-7" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">
              Header Clusters
            </p>
            <h3 className="text-3xl font-black text-slate-900 tracking-tighter font-heading">
              {colCount}<span className="text-indigo-400 text-xs ml-1 italic opacity-60">Cols</span>
            </h3>
          </div>
        </div>

        <div className="h-12 w-[1px] bg-slate-200 hidden lg:block" />

        <div className="flex-1 min-w-[200px] bg-white border border-slate-200 rounded-2xl p-4 hidden lg:block">
           <div className="flex items-center gap-3 mb-2">
              <FileSpreadsheet className="h-4 w-4 text-slate-400" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Target Manifest</span>
           </div>
           <div className="flex flex-wrap gap-2">
              {columns.slice(0, 4).map((col) => (
                <span key={col} className="text-[9px] font-bold uppercase tracking-widest text-slate-400 bg-slate-100/50 px-2.5 py-1 rounded-md border border-slate-200/50 whitespace-nowrap">
                   {col}
                </span>
              ))}
              {columns.length > 4 && (
                <span className="text-[9px] font-bold uppercase tracking-widest text-primary/40 px-1 py-1">
                   +{columns.length - 4} MORE
                </span>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};
