"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/navbar";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { StatsGrid } from "@/components/dashboard/stats-grid";
import { ChartGallery } from "@/components/dashboard/chart-gallery";
import { UploadFooter } from "@/components/upload/upload-footer";
import { Skeleton } from "@/components/ui/skeleton";

import { useRouter, useSearchParams } from "next/navigation";
import { DashboardData } from "@/lib/mock-dashboard-data";
import { AnalysisResults, useAnalytics } from "@/context/AnalyticsContext";

export default function DashboardPage() {
  const { results } = useAnalytics();
  const searchParams = useSearchParams();
  const router = useRouter();
  const domainParam = searchParams?.get("domain");
  const [checking, setChecking] = useState(true);

  const activeDomain =
    domainParam === "engineering" ? "engineering" : "medical";

  useEffect(() => {
    // If we have results, stop checking. 
    // If not, give it a tiny moment to ensure context is hydrated
    if (results) {
      setChecking(false);
    } else {
      const timer = setTimeout(() => {
        if (!results) {
          router.push("/upload");
        }
        setChecking(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [results, router]);

  // Use real results only
  const data = results as AnalysisResults;

  if (checking || !data) {
    return (
      <div className="min-h-screen bg-background relative overflow-hidden flex flex-col">
        {/* Background Auras */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
        
        <Navbar />
        <main className="container mx-auto px-4 py-12 grow relative z-10">
          <div className="space-y-8">
            <div className="flex justify-between items-end">
               <div className="space-y-2">
                 <Skeleton className="h-4 w-32 bg-primary/10" />
                 <Skeleton className="h-12 w-64 bg-primary/10" />
                 <Skeleton className="h-6 w-48 bg-primary/10" />
               </div>
               <div className="flex gap-4">
                 <Skeleton className="h-16 w-32 bg-primary/10" />
                 <Skeleton className="h-16 w-32 bg-primary/10" />
               </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-32 rounded-3xl bg-secondary/50" />
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <Skeleton className="h-[400px] rounded-3xl bg-secondary/50" />
               <Skeleton className="h-[400px] rounded-3xl bg-secondary/50" />
            </div>
          </div>
        </main>
        <UploadFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col">
      {/* Static Background Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[150px] pointer-events-none opacity-50" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/5 rounded-full blur-[150px] pointer-events-none opacity-50" />

      <Navbar />

      <main id="dashboard-content" className="container mx-auto px-6 py-12 grow relative z-10">
        <DashboardHeader
          datasetName={data.datasetName}
          domain={activeDomain}
        />

        <div className="space-y-12">
          <StatsGrid stats={data.stats} />
          <ChartGallery chartsData={data.charts} />
        </div>
      </main>

      <UploadFooter />
    </div>
  );
}
