"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { UploadHeader } from "@/components/upload/upload-header";
import { UploadCard } from "@/components/upload/upload-card";
import { DataPreview } from "@/components/upload/data-preview";
import { AnalyzeButton } from "@/components/upload/analyze-button";
import { UploadFooter } from "@/components/upload/upload-footer";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";
import Papa from "papaparse";
import * as XLSX from "xlsx";

import { useAnalytics } from "@/context/AnalyticsContext";

export default function UploadPage() {
  const { setDataset, resetAnalysis } = useAnalytics();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [localPreviewData, setLocalPreviewData] = useState<any[]>([]);
  const [localColumns, setLocalColumns] = useState<string[]>([]);
  const [isParsing, setIsParsing] = useState(false);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setIsParsing(true);

    const reader = new FileReader();

    if (file.name.endsWith(".csv")) {
      reader.onload = (e) => {
        const text = e.target?.result as string;
        Papa.parse(text, {
          header: true,
          preview: 10,
          complete: (results) => {
            setLocalPreviewData(results.data.slice(0, 10)); // Keep only first 10 for preview
            if (results.data.length > 0) {
              const headers = Object.keys(results.data[0] as Record<string, unknown>);
              setLocalColumns(headers);
              setDataset(results.data as any[], headers);
            }
            setIsParsing(false);
          },
        });
      };
      reader.readAsText(file);
    } else if (file.name.endsWith(".xlsx") || file.name.endsWith(".xls")) {
      reader.onload = (e) => {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: "array" });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

          if (jsonData.length > 0) {
            const headers = jsonData[0] as string[];
            const fullData = jsonData.slice(1).map((row: any) => {
              const obj: any = {};
              headers.forEach((header, index) => {
                obj[header] = row[index];
              });
              return obj;
            });
            const previewRows = fullData.slice(0, 10);
            setLocalColumns(headers);
            setLocalPreviewData(previewRows);
            setDataset(fullData, headers);
          }
          setIsParsing(false);
      };
      reader.readAsArrayBuffer(file);
    }
  };

  const handleFileRemove = () => {
    setSelectedFile(null);
    setLocalPreviewData([]);
    setLocalColumns([]);
    resetAnalysis();
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Static Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-indigo-500/5 rounded-full blur-[100px]" />
      </div>

      <Navbar />

      <main className="container mx-auto px-6 py-20 md:py-32 relative z-10">
        <UploadHeader />

        <UploadCard
          selectedFile={selectedFile}
          onFileSelect={handleFileSelect}
          onFileRemove={handleFileRemove}
          isUploading={isParsing}
        />

        {isParsing && (
          <div className="flex justify-center mt-16">
            <div className="glass-card px-8 py-4 rounded-2xl flex items-center gap-4 text-primary font-bold shadow-sm">
              <Loader2 className="h-6 w-6 animate-spin" />
              <span className="tracking-widest uppercase text-[10px]">Architecting Data Workspace...</span>
            </div>
          </div>
        )}

        {!isParsing && selectedFile && localPreviewData.length > 0 && (
          <div className="space-y-12 mt-16">
            <DataPreview data={localPreviewData} columns={localColumns} />
            <AnalyzeButton />
          </div>
        )}
      </main>

      <UploadFooter />
    </div>
  );
}
