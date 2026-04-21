"use client";

import React, { useState } from "react";
import { Download, FileText, FileCode, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashboardData } from "@/lib/mock-dashboard-data";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface ExportControlsProps {
  data: DashboardData;
  domain: string;
}

export const ExportControls = ({ data, domain }: ExportControlsProps) => {
  const [exporting, setExporting] = useState<"none" | "pdf" | "csv">("none");
  const [success, setSuccess] = useState<"none" | "pdf" | "csv">("none");

  const handleCSVExport = () => {
    setExporting("csv");
    
    try {
      const headers = ["Metric", "Value"];
      const rows = [
        ["Dataset Name", data.datasetName],
        ["Domain", domain],
        ["Analysis Date", new Date().toLocaleDateString()],
        [], 
        ["SUMMARY STATISTICS", ""],
      ];

      data.stats.forEach(stat => {
        rows.push([stat.label, stat.value]);
      });

      rows.push([], ["DISTRIBUTION DATA", ""]);
      
      data.charts.bar.forEach(item => {
        rows.push([item.name, item.value.toString()]);
      });

      const csvContent = "data:text/csv;charset=utf-8," 
        + rows.map(e => e.join(",")).join("\n");

      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `DataPulse_${domain}_Analysis.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setSuccess("csv");
      setTimeout(() => setSuccess("none"), 3000);
    } catch (error) {
      console.error("CSV Export failed:", error);
    } finally {
      setExporting("none");
    }
  };

  const handlePDFExport = async () => {
    setExporting("pdf");
    const element = document.getElementById("dashboard-content");
    
    if (!element) {
      setExporting("none");
      return;
    }

    const style = document.createElement("style");
    style.innerHTML = `
      #dashboard-content, #dashboard-content * {
        background-color: #ffffff !important;
        color: #1a1a1a !important;
        border-color: #e2e8f0 !important;
        fill: #1a1a1a !important;
        stroke: #e2e8f0 !important;
        background-image: none !important;
        box-shadow: none !important;
        text-shadow: none !important;
      }
    `;
    document.head.appendChild(style);

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`DataPulse_${domain}_Report.pdf`);

      setSuccess("pdf");
      setTimeout(() => setSuccess("none"), 3000);
    } catch (error) {
      console.error("PDF Export failed:", error);
    } finally {
      document.head.removeChild(style); 
      setExporting("none");
    }
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-between p-12 bg-slate-50 rounded-[2.5rem] border border-slate-200 mb-24 relative overflow-hidden group">
      <div className="flex items-center gap-6 mb-8 md:mb-0 relative z-10 text-center md:text-left">
        <div className="h-16 w-16 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
           <Download className="h-8 w-8" />
        </div>
        <div>
          <h2 className="text-3xl font-black text-slate-900 font-heading tracking-tight">Archive Findings</h2>
          <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest mt-1">
             Permanent copies available in PDF and CSV format
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 relative z-10">
        <Button
          size="lg"
          variant="outline"
          onClick={handlePDFExport}
          disabled={exporting !== "none"}
          className="rounded-2xl h-14 px-8 border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold uppercase text-[10px] tracking-widest transition-all"
        >
          {exporting === "pdf" ? (
             <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : success === "pdf" ? (
             <CheckCircle2 className="mr-2 h-4 w-4 text-emerald-500" />
          ) : (
             <FileText className="mr-2 h-4 w-4" />
          )}
          Export PDF
        </Button>

        <Button
          size="lg"
          onClick={handleCSVExport}
          disabled={exporting !== "none"}
          className="rounded-2xl h-14 px-8 bg-primary text-white hover:bg-primary/90 font-bold uppercase text-[10px] tracking-widest shadow-lg shadow-primary/20 transition-all border-0"
        >
          {exporting === "csv" ? (
             <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : success === "csv" ? (
             <CheckCircle2 className="mr-2 h-4 w-4 text-white" />
          ) : (
             <FileCode className="mr-2 h-4 w-4" />
          )}
          Export CSV
        </Button>
      </div>

      <div className="absolute top-0 right-0 h-40 w-40 bg-primary/5 rounded-full blur-3xl -translate-y-20 translate-x-20" />
      <div className="absolute bottom-0 left-0 h-40 w-40 bg-primary/5 rounded-full blur-3xl translate-y-20 -translate-x-20" />
    </div>
  );
};
