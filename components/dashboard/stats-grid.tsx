"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface Stat {
  label: string;
  value: string;
  trend: "up" | "down" | "neutral";
  percentage: string;
}

interface StatsGridProps {
  stats: Stat[];
}

export const StatsGrid = ({ stats }: StatsGridProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((stat, idx) => {
        const TrendIcon =
          stat.trend === "up"
            ? TrendingUp
            : stat.trend === "down"
            ? TrendingDown
            : Minus;

        return (
          <div
            key={stat.label}
            className="group relative bg-white border border-slate-100 p-5 rounded-2xl hover:border-primary/20 transition-all duration-300 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-heading">
                    {stat.label}
                  </p>
                  <h3 className="text-3xl font-black text-slate-900 tracking-tighter font-heading leading-none">
                    {stat.value}
                  </h3>
                </div>
                <div className={cn(
                  "h-8 w-8 rounded-lg flex items-center justify-center shrink-0 border",
                  stat.trend === "up" ? "bg-emerald-50 text-emerald-600 border-emerald-100" : 
                  stat.trend === "down" ? "bg-rose-50 text-rose-600 border-rose-100" : "bg-amber-50 text-amber-600 border-amber-100"
                )}>
                  <TrendIcon className="h-4 w-4" />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                <div className="flex items-center gap-2">
                   <div className={cn("h-1.5 w-1.5 rounded-full", stat.trend === "up" ? "bg-emerald-500" : "bg-primary")} />
                   <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                     Variance: <span className={cn(stat.trend === "up" ? "text-emerald-600" : "text-primary")}>{stat.percentage}</span>
                   </span>
                </div>
                <ArrowUpRight className="h-3 w-3 text-slate-300" />
              </div>
            </div>

            {/* Decorative data lines */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 flex">
               <div className="h-full bg-primary/20 flex-1" />
               <div className="h-full bg-primary/40 flex-1" />
               <div className="h-full bg-primary flex-1" />
            </div>
          </div>
        );
      })}
    </div>
  );
};
