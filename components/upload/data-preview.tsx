"use client";

import React, { useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { motion } from "framer-motion";

interface DataPreviewProps {
  data: any[];
  columns: string[];
}

export const DataPreview = ({ data, columns }: DataPreviewProps) => {
  const columnHelper = createColumnHelper<any>();

  const tableColumns = useMemo(
    () =>
      columns.map((col) =>
        columnHelper.accessor(col, {
          header: col,
          cell: (info) => info.getValue(),
        })
      ),
    [columns, columnHelper]
  );

  const table = useReactTable({
    data,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (!data || data.length === 0) return null;

  return (
    <div className="space-y-6 mt-16 mb-24">
      <div className="flex items-center justify-between px-2">
        <div className="space-y-1">
          <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-800 font-heading">
            Structural Preview / <span className="text-slate-400 text-[10px]">L1-Cache Data</span>
          </h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
             Synchronizing {data.length} snapshots from deployment buffer
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-3">
           <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
           <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">Verified Integrity</span>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto custom-scrollbar max-h-[500px]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50 backdrop-blur-md sticky top-0 z-20">
                {columns.map((column) => (
                  <th
                    key={column}
                    className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 whitespace-nowrap"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {data.map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors group">
                  {columns.map((column) => (
                    <td
                      key={`${i}-${column}`}
                      className="px-8 py-5 text-xs font-semibold text-slate-600 whitespace-nowrap group-hover:text-slate-900 transition-colors"
                    >
                      {row[column]?.toString() || "-"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="flex justify-end px-4">
         <p className="text-[10px] font-bold uppercase tracking-widest text-slate-200 italic">
            Display truncated for structural verification only
         </p>
      </div>
    </div>
  );
};
