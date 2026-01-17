"use client";

import { motion } from "framer-motion";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface MetricBarProps {
  label: string;
  valueA: number;
  valueB: number;
  colorA: string; // e.g., "bg-blue-500"
  colorB: string; // e.g., "bg-emerald-500"
}

export function MetricBar({ label, valueA, valueB, colorA, colorB }: MetricBarProps) {
  return (
    <div className="w-full py-4 border-b border-slate-800 last:border-0">
      <div className="flex justify-between items-end mb-2">
        <span className="text-sm font-medium text-slate-400 uppercase tracking-wider">{label}</span>
      </div>

      {/* Asset A Bar */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-12 text-right text-xs font-mono text-slate-300">
          {valueA}/100
        </div>
        <div className="flex-1 h-3 bg-slate-800 rounded-sm overflow-hidden relative">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: `${valueA}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={twMerge("h-full rounded-sm", colorA)}
          />
        </div>
      </div>

      {/* Asset B Bar */}
      <div className="flex items-center gap-3">
        <div className="w-12 text-right text-xs font-mono text-slate-300">
          {valueB}/100
        </div>
        <div className="flex-1 h-3 bg-slate-800 rounded-sm overflow-hidden relative">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: `${valueB}%` }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className={twMerge("h-full rounded-sm", colorB)}
          />
        </div>
      </div>
    </div>
  );
}
