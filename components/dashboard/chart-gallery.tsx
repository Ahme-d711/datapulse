"use client";

import React from "react";
import { cn } from "@/lib/utils";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ComposedChart,
  Line,
} from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface ChartGalleryProps {
  chartsData: {
    bar: { name: string; value: number }[];
    line: { name: string; value: number }[];
    pie: { name: string; value: number }[];
    breakdown: { label: string; value: number }[];
  };
}

const COLORS = [
  "oklch(0.6 0.22 260)", // Indigo
  "oklch(0.7 0.15 190)", // Cyan
  "oklch(0.65 0.2 150)", // Emerald
  "oklch(0.8 0.18 80)",  // Gold
  "oklch(0.6 0.25 20)",  // Rose
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-2xl">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1 font-heading">{label}</p>
        <p className="text-xl font-black text-slate-900 tracking-tighter font-heading">
          {payload[0].value.toLocaleString()}
          <span className="text-primary text-[10px] ml-1 font-bold uppercase tracking-widest italic opacity-60">Snapshots</span>
        </p>
      </div>
    );
  }
  return null;
};

export const ChartGallery = ({ chartsData }: ChartGalleryProps) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
      {/* 1. Composed Distribution */}
      {chartsData.bar && chartsData.bar.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm flex flex-col">
          <div className="p-6 pb-2">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 font-heading">
              Linear Distribution Vector
            </h3>
          </div>
          <div className="h-[350px] w-full p-6 pt-0 mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartsData.bar} margin={{ top: 20, right: 0, left: -30, bottom: 0 }}>
                <XAxis 
                   dataKey="name" 
                   stroke="#e2e8f0" 
                   fontSize={9} 
                   tick={{ fill: "#94a3b8", fontWeight: 700 }}
                   tickLine={false} 
                   axisLine={false} 
                   dy={10}
                />
                <YAxis 
                   stroke="#e2e8f0" 
                   fontSize={9} 
                   tick={{ fill: "#94a3b8", fontWeight: 700 }}
                   tickLine={false} 
                   axisLine={false} 
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: "#f8fafc" }} />
                <Bar 
                   dataKey="value" 
                   fill="oklch(0.6 0.22 260)" 
                   fillOpacity={0.1}
                   stroke="oklch(0.6 0.22 260)"
                   strokeWidth={1}
                   radius={[4, 4, 0, 0]} 
                   isAnimationActive={false}
                />
                <Line 
                   type="monotone" 
                   dataKey="value" 
                   stroke="oklch(0.6 0.22 260)" 
                   strokeWidth={2} 
                   dot={{ r: 3, fill: "oklch(0.6 0.22 260)", strokeWidth: 0 }}
                   isAnimationActive={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* 2. Temporal Variance */}
      {chartsData.line && chartsData.line.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm flex flex-col">
          <div className="p-6 pb-2">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 font-heading">
              Temporal Regression Sequence
            </h3>
          </div>
          <div className="h-[350px] w-full p-6 pt-0 mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartsData.line} margin={{ top: 20, right: 0, left: -30, bottom: 0 }}>
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.55 0.2 270)" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="oklch(0.55 0.2 270)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis 
                   dataKey="name" 
                   stroke="#e2e8f0" 
                   fontSize={9} 
                   tick={{ fill: "#94a3b8", fontWeight: 700 }}
                   tickLine={false} 
                   axisLine={false} 
                   dy={10}
                />
                <YAxis 
                   stroke="#e2e8f0" 
                   fontSize={9} 
                   tick={{ fill: "#94a3b8", fontWeight: 700 }}
                   tickLine={false} 
                   axisLine={false} 
                />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                   type="stepAfter" 
                   dataKey="value" 
                   stroke="oklch(0.55 0.2 270)" 
                   strokeWidth={2}
                   fill="url(#areaGrad)" 
                   isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* 3. Multi-Dimensional Radar */}
      {chartsData.pie && chartsData.pie.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm flex flex-col">
          <div className="p-6 pb-2">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 font-heading">
              Correlation Spider Matrix
            </h3>
          </div>
          <div className="h-[350px] w-full p-6 pt-0 mt-auto flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartsData.pie}>
                <PolarGrid stroke="#f1f5f9" />
                <PolarAngleAxis 
                   dataKey="name" 
                   tick={{ fill: "#94a3b8", fontSize: 9, fontWeight: 700 }} 
                />
                <Radar
                   name="Segment"
                   dataKey="value"
                   stroke="oklch(0.6 0.22 260)"
                   fill="oklch(0.6 0.22 260)"
                   fillOpacity={0.1}
                   isAnimationActive={false}
                />
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* 4. Operational Breakdown List */}
      {chartsData.breakdown && chartsData.breakdown.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm flex flex-col">
          <div className="p-6 pb-4">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 font-heading">
              Systemic Load Analytics
            </h3>
          </div>
          <div className="p-6 pt-0 space-y-4">
            {chartsData.breakdown.map((item, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">{item.label}</span>
                  <span className="text-slate-900 text-xs font-black font-heading">{item.value}%</span>
                </div>
                <div className="flex gap-1 h-1 w-full">
                   {Array.from({ length: 20 }).map((_, i) => (
                     <div 
                        key={i} 
                        className={cn(
                          "flex-1 rounded-full px-1 overflow-hidden",
                          i < (item.value / 5) ? "bg-primary" : "bg-slate-100"
                        )} 
                     />
                   ))}
                </div>
              </div>
            ))}
            <div className="mt-6 pt-4 border-t border-slate-50">
               <div className="flex items-center justify-between text-[8px] font-bold uppercase tracking-widest text-slate-300">
                  <span>Optimizer v4.2 Active</span>
                  <span>Recursive sync: 0.1ms</span>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
