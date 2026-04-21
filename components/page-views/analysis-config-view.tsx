"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/navbar";
import { DatasetSummary } from "@/components/analysis/dataset-summary";
import { AnalysisOptions } from "@/components/analysis/analysis-options";
import { ColumnSelector } from "@/components/analysis/column-selector";
import { ModuleSelector } from "@/components/analysis/module-selector";
import { UploadFooter } from "@/components/upload/upload-footer";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw, ArrowLeft, Settings2, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAnalytics } from "@/context/AnalyticsContext";

export default function AnalysisConfigPage() {
  const router = useRouter();
  const { dataset, columns: contextColumns, isLoading, runAnalysis } = useAnalytics();
  const [selectedOptions, setSelectedOptions] = useState<string[]>(["mean", "median", "std_dev"]);
  const [selectedColumns, setSelectedColumns] = useState<string[]>([]);
  const [selectedModule, setSelectedModule] = useState<string | null>(null);

  const handleRunAnalysis = async () => {
    if (canRun && selectedModule) {
      await runAnalysis(selectedModule as "medical" | "engineering", selectedOptions, selectedColumns);
      router.push(`/dashboard?domain=${selectedModule}`);
    }
  };

  const handleOptionToggle = (id: string) => {
    setSelectedOptions((prev) =>
      prev.includes(id) ? prev.filter((o) => o !== id) : [...prev, id]
    );
  };

  const handleReset = () => {
    setSelectedOptions([]);
    setSelectedColumns([]);
    setSelectedModule(null);
  };

  const canRun = selectedOptions.length > 0 && selectedModule !== null;

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Static Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-[20%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/5 rounded-full blur-[120px]" />
      </div>

      <Navbar />

      <main className="container mx-auto px-6 py-16 md:py-24 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="flex-1">
            <Link
              href="/upload"
              className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-primary transition-colors mb-6 group"
            >
              <ArrowLeft className="h-3 w-3" />
              Re-initialize Buffer
            </Link>
            <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-slate-900 font-heading">
              Configure <span className="text-primary italic">Process.</span>
            </h1>
            <p className="text-slate-500 text-lg mt-4 max-w-xl">
              Calibrate the metadata parameters and select specialized modules for the transformation sequence.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="lg"
              onClick={handleReset}
              className="rounded-2xl h-16 px-8 border-slate-200 bg-white hover:bg-rose-50 hover:text-rose-500 hover:border-rose-100 font-bold uppercase text-[10px] tracking-widest transition-all"
            >
              <RotateCcw className="mr-3 h-4 w-4" />
              Clear Cache
            </Button>
            <Button
              size="lg"
              disabled={!canRun || isLoading}
              onClick={handleRunAnalysis}
              className="rounded-2xl h-16 px-12 text-xs font-bold uppercase tracking-widest shadow-lg shadow-primary/20 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all bg-primary text-white group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-3">
                {isLoading ? (
                  <>
                    Synthesizing...
                    <Loader2 className="h-5 w-5 animate-spin" />
                  </>
                ) : (
                  <>
                    Execute Analysis
                    <Play className="h-4 w-4 fill-current" />
                  </>
                )}
              </span>
            </Button>
          </div>
        </div>

        <div className="space-y-12">
          <DatasetSummary
            rowCount={dataset?.length || 0}
            colCount={contextColumns.length}
            columns={contextColumns}
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <AnalysisOptions
                selectedOptions={selectedOptions}
                onOptionToggle={handleOptionToggle}
              />
            </div>
            <div className="lg:col-span-1">
              <ColumnSelector
                options={contextColumns}
                selectedColumns={selectedColumns}
                onChange={setSelectedColumns}
              />
            </div>
          </div>

          <ModuleSelector
            selectedModule={selectedModule}
            onSelect={setSelectedModule}
          />
        </div>
      </main>

      <UploadFooter />
    </div>
  );
}
