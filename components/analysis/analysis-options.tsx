"use client";

import React from "react";
import { BarChart2, Zap, GitBranch, Calculator, LineChart, PieChart } from "lucide-react";
import { cn } from "@/lib/utils";

interface Option {
  id: string;
  label: string;
  description: string;
  icon: any;
  category: "basic" | "relationships" | "advanced";
}

const OPTIONS: Option[] = [
  {
    id: "descriptive",
    label: "Descriptive Stats",
    description: "Mean, Median, Std Dev, Variance",
    icon: Calculator,
    category: "basic",
  },
  {
    id: "correlation",
    label: "Correlation Matrix",
    description: "Pearson & Spearman coefficient maps",
    icon: PieChart,
    category: "relationships",
  },
  {
    id: "regression",
    label: "Regression Analysis",
    description: "Multi-variable linear & non-linear prediction",
    icon: LineChart,
    category: "advanced",
  },
  {
    id: "clustering",
    label: "Pattern Clustering",
    description: "K-means and hierarchical data grouping",
    icon: GitBranch,
    category: "advanced",
  },
];

interface AnalysisOptionsProps {
  selectedOptions: string[];
  onOptionToggle: (id: string) => void;
}

export const AnalysisOptions = ({
  selectedOptions,
  onOptionToggle,
}: AnalysisOptionsProps) => {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
         <div className="h-4 w-1 bg-primary rounded-full shadow-sm" />
         <h2 className="text-xs font-black uppercase tracking-[0.3em] text-slate-800 font-heading">
            Algorithmic <span className="text-slate-400">Parameters</span>
         </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {OPTIONS.map((option) => {
          const isSelected = selectedOptions.includes(option.id);
          const Icon = option.icon;

          return (
            <div
              key={option.id}
              className="cursor-pointer group"
              onClick={() => onOptionToggle(option.id)}
            >
              <div className={cn(
                "rounded-[1.5rem] p-4 transition-all duration-200 border min-h-[100px] flex items-center",
                isSelected 
                  ? "bg-primary border-primary shadow-lg shadow-primary/20" 
                  : "bg-white border-slate-200 hover:border-slate-300"
              )}>
                <div className="flex items-center gap-4 w-full">
                  <div
                    className={cn(
                      "h-12 w-12 rounded-xl flex items-center justify-center transition-colors shadow-sm shrink-0",
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-slate-50 text-primary group-hover:bg-slate-100"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-0.5">
                    <h3 className={cn(
                      "text-xs font-bold uppercase tracking-widest transition-colors",
                      isSelected ? "text-white" : "text-slate-900"
                    )}>
                      {option.label}
                    </h3>
                    <p className={cn(
                      "text-[9px] font-medium leading-relaxed transition-colors",
                      isSelected ? "text-white/70" : "text-slate-400 opacity-60"
                    )}>
                      {option.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-4 border-t border-slate-100">
         <p className="text-[10px] font-bold uppercase tracking-widest text-slate-300 italic text-center">
            Multi-threaded compute allocation enabled for selected schemas
         </p>
      </div>
    </div>
  );
};
