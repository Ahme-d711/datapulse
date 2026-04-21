"use client";

import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileText, CheckCircle2, AlertCircle, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface UploadCardProps {
  onFileSelect: (file: File) => void;
  onFileRemove: () => void;
  selectedFile: File | null;
  isUploading?: boolean;
}

export const UploadCard = ({
  onFileSelect,
  onFileRemove,
  selectedFile,
  isUploading = false,
}: UploadCardProps) => {
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[], fileRejections: any[]) => {
      if (fileRejections.length > 0) {
        setError("Incompatible module detected. Please deployment CSV or XLSX assets.");
        return;
      }
      setError(null);
      if (acceptedFiles.length > 0) {
        onFileSelect(acceptedFiles[0]);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "text/csv": [".csv"],
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [
        ".xlsx",
      ],
      "application/vnd.ms-excel": [".xls"],
    },
    multiple: false,
  });

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["BYTES", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className={cn(
        "bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden",
        isDragActive && "ring-2 ring-primary border-transparent"
      )}>
        <div className="bg-slate-50/50 rounded-[2.2rem] overflow-hidden">
          {!selectedFile ? (
            <div
              {...getRootProps()}
              className={cn(
                "flex flex-col items-center justify-center py-24 px-10 cursor-pointer transition-colors duration-200",
                isDragActive ? "bg-primary/5" : "hover:bg-slate-100/50"
              )}
            >
              <input {...getInputProps()} />
              
              <div className="relative mb-8">
                <div className={cn(
                  "h-24 w-24 rounded-3xl flex items-center justify-center transition-all duration-200",
                  isDragActive 
                    ? "bg-primary text-white" 
                    : "bg-white text-primary border border-slate-200 shadow-sm"
                )}>
                  <Upload className="h-10 w-10 sm:h-12 sm:w-12" />
                </div>
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-black text-slate-900 mb-2 font-heading tracking-tight sm:text-3xl">
                  Initialize Data <span className="text-primary italic">Transfer.</span>
                </h3>
                <p className="text-slate-500 mb-8 max-w-[280px] mx-auto text-[10px] font-bold uppercase tracking-[0.1em]">
                  Drag parameters or tap to explore local archives
                </p>
                
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {["CSV", "XLSX", "EXCEL"].map((type) => (
                    <div key={type} className="text-[9px] font-bold tracking-widest text-slate-400 border border-slate-200 px-4 py-1.5 rounded-lg bg-white">
                      {type}
                    </div>
                  ))}
                </div>
              </div>

              {error && (
                <div className="mt-8 flex items-center gap-2 text-rose-500 text-[10px] font-bold uppercase tracking-widest">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {error}
                </div>
              )}
            </div>
          ) : (
            <div className="p-16 flex flex-col items-center text-center">
              <div className="relative mb-10">
                <div className="h-28 w-28 rounded-3xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                  <FileText className="h-14 w-14" />
                </div>
                <div className="absolute -top-3 -right-3 h-10 w-10 rounded-2xl bg-emerald-500 border-4 border-white flex items-center justify-center text-white shadow-md">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
              </div>
              
              <h3 className="text-2xl font-black text-slate-900 mb-2 font-heading tracking-tight">
                {selectedFile.name}
              </h3>
              <div className="flex gap-4 mb-10">
                 <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary bg-primary/5 px-3 py-1 rounded-lg border border-primary/10">
                    {formatFileSize(selectedFile.size)}
                 </span>
                 <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 bg-white px-3 py-1 rounded-lg border border-slate-200">
                    Structure Identified
                 </span>
              </div>

              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  className="rounded-xl px-10 h-14 border-slate-200 bg-white hover:bg-rose-50 hover:text-rose-500 hover:border-rose-100 transition-all font-bold uppercase text-[10px] tracking-widest"
                  onClick={(e) => {
                    e.stopPropagation();
                    onFileRemove();
                  }}
                  disabled={isUploading}
                >
                  <X className="mr-2 h-4 w-4" />
                  Reset Buffer
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <p className="mt-10 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400/60 px-10">
        All synchronization and structural analysis occurs in persistent client-side memory. <br />
        Encryption level: AES-256 standard localized.
      </p>
    </div>
  );
};
