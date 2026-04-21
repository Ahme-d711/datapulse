"use client";

import React from "react";
import Select, { MultiValue, StylesConfig } from "react-select";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ListFilter } from "lucide-react";

interface ColumnOption {
  value: string;
  label: string;
}

interface ColumnSelectorProps {
  options: string[];
  selectedColumns: string[];
  onChange: (selected: string[]) => void;
}

export const ColumnSelector = ({
  options,
  selectedColumns,
  onChange,
}: ColumnSelectorProps) => {
  const selectOptions: ColumnOption[] = options.map((opt) => ({
    value: opt,
    label: opt,
  }));

  const value = selectOptions.filter((opt) => selectedColumns.includes(opt.value));

  const handleChange = (newValue: MultiValue<ColumnOption>) => {
    onChange(newValue.map((v) => v.value));
  };

  const customStyles: StylesConfig<ColumnOption, true> = {
    control: (provided, state) => ({
      ...provided,
      backgroundColor: "white",
      borderColor: state.isFocused ? "var(--primary)" : "#e2e8f0",
      borderRadius: "1.25rem",
      padding: "8px",
      boxShadow: state.isFocused ? "0 4px 6px -1px rgb(0 0 0 / 0.1)" : "none",
      transition: "all 0.2s ease",
      "&:hover": {
        borderColor: "#cbd5e1",
      },
    }),
    menu: (provided) => ({
      ...provided,
      backgroundColor: "white",
      border: "1px solid #e2e8f0",
      borderRadius: "1.25rem",
      boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
      overflow: "hidden",
      padding: "8px",
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isFocused ? "rgba(var(--primary), 0.05)" : "transparent",
      color: state.isFocused ? "var(--primary)" : "#475569",
      borderRadius: "0.75rem",
      margin: "2px 0",
      cursor: "pointer",
      fontSize: "12px",
      fontWeight: "600",
      "&:active": {
        backgroundColor: "rgba(var(--primary), 0.1)",
      },
    }),
    multiValue: (provided) => ({
      ...provided,
      backgroundColor: "rgba(37, 99, 235, 0.1)",
      borderRadius: "0.75rem",
      border: "1px solid rgba(37, 99, 235, 0.2)",
      color: "var(--primary)",
      padding: "2px 8px",
    }),
    multiValueLabel: (provided) => ({
      ...provided,
      color: "var(--primary)",
      fontSize: "10px",
      fontWeight: "700",
    }),
    multiValueRemove: (provided) => ({
      ...provided,
      color: "var(--primary)",
      "&:hover": {
        backgroundColor: "transparent",
        color: "#dc2626",
      },
    }),
    placeholder: (provided) => ({
      ...provided,
      color: "#94a3b8",
      fontSize: "12px",
      fontWeight: "600",
    }),
  };

  return (
    <div className="bg-white rounded-[2rem] border border-slate-200 p-2 shadow-sm overflow-hidden h-full">
       <div className="bg-slate-50/50 rounded-[1.8rem] p-8 space-y-6 flex flex-col h-full">
          <div className="flex items-center gap-4">
             <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-sm">
                <ListFilter className="h-5 w-5" />
             </div>
             <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-800 font-heading">
                Header <span className="text-primary">Selection.</span>
             </h2>
          </div>

          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 leading-loose">
            Isolation protocols for specific header clusters. All entries initialized if manifest remains null.
          </p>

          <div className="flex-1">
            <Select
              isMulti
              options={selectOptions}
              value={value}
              onChange={handleChange}
              styles={customStyles}
              menuPortalTarget={typeof document !== "undefined" ? document.body : null}
              menuPosition="fixed"
              placeholder="Query Manifest..."
              className="react-select-container"
              classNamePrefix="react-select"
            />
          </div>

          <div className="pt-4 border-t border-slate-100">
             <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-slate-300">
                <span>Buffer Priority</span>
                <span className="text-primary/40">Active Alpha</span>
             </div>
          </div>
       </div>
    </div>
  );
};
