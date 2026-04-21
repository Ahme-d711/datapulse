"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export const AnalyzeButton = () => {
  return (
    <div className="flex justify-center mb-32">
      <Link href="/analysis">
        <Button
          size="lg"
          className="rounded-[2rem] cursor-pointer h-20 px-16 text-xl font-black shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all bg-primary font-heading tracking-tighter text-white"
        >
          <span className="flex items-center gap-3">
            Initialize Full Analysis
            <ArrowRight className="h-6 w-6" />
          </span>
        </Button>
      </Link>
    </div>
  );
};
