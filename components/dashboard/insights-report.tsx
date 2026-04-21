"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Brain, Sparkles, AlertTriangle, Lightbulb, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface InsightsReportProps {
  executiveSummary: string;
  items: {
    type: "positive" | "neutral" | "warning";
    title: string;
    text: string;
  }[];
}

const getIcon = (type: string) => {
  if (type === "positive") return <CheckCircle2 className="h-4 w-4 text-green-600" />;
  if (type === "warning") return <AlertTriangle className="h-4 w-4 text-amber-600" />;
  return <Lightbulb className="h-4 w-4 text-blue-600" />;
};

const getColors = (type: string) => {
  if (type === "positive") return "bg-emerald-50 border-emerald-100";
  if (type === "warning") return "bg-rose-50 border-rose-100";
  return "bg-slate-50 border-slate-100";
};

export const InsightsReport = ({
  executiveSummary,
  items,
}: InsightsReportProps) => {
  return (
    <div className="mb-24">
      <div className="flex items-center gap-4 mb-10">
        <div className="h-14 w-14 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
          <Brain className="h-7 w-7" />
        </div>
        <div>
          <h2 className="text-3xl font-black text-slate-900 font-heading tracking-tight">Discovery Engine</h2>
          <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Autonomous Analysis Report
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-primary/5 border border-primary/10 rounded-3xl overflow-hidden shadow-sm h-full flex flex-col">
            <div className="p-8 md:p-10 flex-1">
              <div className="space-y-8">
                <div className="flex items-center gap-3">
                   <Badge className="bg-primary text-white px-3 font-bold h-6 uppercase text-[9px] tracking-widest">Executive Summary</Badge>
                   <div className="h-px flex-grow bg-primary/10" />
                </div>
                <div className="relative">
                  <div className="absolute -left-6 top-0 bottom-0 w-1 bg-primary rounded-full opacity-30" />
                  <p className="text-xl md:text-2xl font-bold text-slate-800 leading-relaxed font-heading italic">
                    "{executiveSummary}"
                  </p>
                </div>
              </div>
            </div>
            <div className="px-10 py-4 bg-primary/5 border-t border-primary/5">
               <p className="text-[10px] font-bold uppercase tracking-widest text-primary/40 text-right italic">
                  Cluster-01 / Global Synthesis Complete
               </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 flex flex-col gap-6">
          {items.map((insight, idx) => (
            <div key={idx}>
              <div className={cn("rounded-2xl border p-6 transition-all shadow-sm bg-white", getColors(insight.type))}>
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 p-2.5 rounded-xl bg-white shadow-sm border border-slate-100 shrink-0">
                    {getIcon(insight.type)}
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-1 shadow-primary/5">{insight.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium">{insight.text}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
