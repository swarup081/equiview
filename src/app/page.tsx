"use client";

import { useState, useMemo } from "react";
import { STOCKS, Stock } from "@/lib/data";
import { MetricBar } from "@/components/MetricBar";
import { TrendingUp, TrendingDown, Shield, Activity, BarChart3, ArrowRightLeft } from "lucide-react";
import { motion } from "framer-motion";
import { clsx } from "clsx";

export default function Dashboard() {
  const [selectedIdA, setSelectedIdA] = useState<string>(STOCKS[0].id);
  const [selectedIdB, setSelectedIdB] = useState<string>(STOCKS[1].id);

  const stockA = STOCKS.find((s) => s.id === selectedIdA);
  const stockB = STOCKS.find((s) => s.id === selectedIdB);

  const verdict = useMemo(() => {
    if (!stockA || !stockB) return null;

    if (stockA.metrics.financialHealth > stockB.metrics.financialHealth + 10) {
      return `${stockA.ticker} is the safer fundamental bet demonstrating superior stability.`;
    } else if (stockB.metrics.financialHealth > stockA.metrics.financialHealth + 10) {
      return `${stockB.ticker} is the safer fundamental bet demonstrating superior stability.`;
    } else if (stockA.metrics.volatility > stockB.metrics.volatility + 10) {
      return `${stockA.ticker} offers higher growth potential but comes with significantly more risk.`;
    } else if (stockB.metrics.volatility > stockA.metrics.volatility + 10) {
      return `${stockB.ticker} offers higher growth potential but comes with significantly more risk.`;
    } else {
      return "Both assets show similar profiles; check valuation to decide.";
    }
  }, [stockA, stockB]);

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 flex items-center gap-2">
            <BarChart3 className="w-8 h-8 text-blue-500" />
            EquiView
          </h1>
          <p className="text-slate-500 text-sm mt-1 uppercase tracking-widest font-medium">
            Comparative Intelligence
          </p>
        </div>
        <div className="mt-4 md:mt-0 text-right">
          <div className="text-xs text-slate-500 font-mono">MARKET STATUS</div>
          <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            LIVE
          </div>
        </div>
      </header>

      {/* Control Panel */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-slate-900/50 border border-slate-800 rounded-xl backdrop-blur-sm">
        <div className="space-y-2">
          <label className="text-xs font-semibold text-blue-400 uppercase tracking-wider flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full" />
            Asset A
          </label>
          <select
            value={selectedIdA}
            onChange={(e) => setSelectedIdA(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer hover:border-slate-600"
          >
            {STOCKS.map((stock) => (
              <option key={stock.id} value={stock.id}>
                {stock.ticker} - {stock.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
             <div className="w-2 h-2 bg-emerald-500 rounded-full" />
            Asset B
          </label>
          <select
            value={selectedIdB}
            onChange={(e) => setSelectedIdB(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 outline-none transition-all appearance-none cursor-pointer hover:border-slate-600"
          >
            {STOCKS.map((stock) => (
              <option key={stock.id} value={stock.id}>
                {stock.ticker} - {stock.name}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* The Arena */}
      {stockA && stockB ? (
        <main className="space-y-8">
          {/* Top Row: Price Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PriceCard stock={stockA} theme="blue" />
            <PriceCard stock={stockB} theme="green" />
          </div>

          {/* Middle Row: Metrics */}
          <section className="bg-slate-900/30 border border-slate-800 rounded-xl p-6 md:p-8">
            <h3 className="text-lg font-semibold text-slate-200 mb-6 flex items-center gap-2 border-b border-slate-800 pb-4">
              <Activity className="w-5 h-5 text-slate-400" />
              Fundamental Comparison
            </h3>
            <div className="space-y-2">
              <MetricBar
                label="Valuation Score"
                valueA={stockA.metrics.valuation}
                valueB={stockB.metrics.valuation}
                colorA="bg-blue-500"
                colorB="bg-emerald-500"
              />
              <MetricBar
                label="Financial Health"
                valueA={stockA.metrics.financialHealth}
                valueB={stockB.metrics.financialHealth}
                colorA="bg-blue-500"
                colorB="bg-emerald-500"
              />
              <MetricBar
                label="Volatility Index"
                valueA={stockA.metrics.volatility}
                valueB={stockB.metrics.volatility}
                colorA="bg-blue-500"
                colorB="bg-emerald-500"
              />
            </div>
          </section>

          {/* Bottom Row: AI Analyst Verdict */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-xl p-6 md:p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-slate-800/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

            <div className="relative z-10">
              <h3 className="text-sm font-semibold text-purple-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Shield className="w-4 h-4" />
                AI Analyst Verdict
              </h3>
              <p className="text-xl md:text-2xl text-slate-200 font-light leading-relaxed">
                {verdict}
              </p>
              <div className="mt-4 pt-4 border-t border-slate-800/50 flex flex-col md:flex-row gap-4 text-sm text-slate-400">
                <div className="flex-1">
                  <span className={clsx("font-semibold mr-1", "text-blue-400")}>{stockA.ticker}:</span>
                  {stockA.summary}
                </div>
                <div className="hidden md:block w-px bg-slate-800" />
                <div className="flex-1">
                   <span className={clsx("font-semibold mr-1", "text-emerald-400")}>{stockB.ticker}:</span>
                   {stockB.summary}
                </div>
              </div>
            </div>
          </motion.section>
        </main>
      ) : (
        <div className="text-center py-20 text-slate-500">
          Select two assets to begin analysis.
        </div>
      )}
    </div>
  );
}

function PriceCard({ stock, theme }: { stock: Stock; theme: "blue" | "green" }) {
  const isPositive = stock.change.startsWith("+");
  const colorClass = theme === "blue" ? "text-blue-400" : "text-emerald-400";
  const bgClass = theme === "blue" ? "bg-blue-500/10 border-blue-500/20" : "bg-emerald-500/10 border-emerald-500/20";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={clsx(
        "p-6 rounded-xl border backdrop-blur-sm transition-all hover:bg-opacity-20",
        bgClass
      )}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-100">{stock.ticker}</h2>
          <p className="text-sm text-slate-400">{stock.name}</p>
        </div>
        <div className={clsx("p-2 rounded-lg bg-slate-950/50", colorClass)}>
           <ArrowRightLeft className="w-5 h-5" />
        </div>
      </div>

      <div className="flex items-end justify-between">
        <div className="text-4xl font-mono font-light text-slate-100">
          ₹{stock.price.toLocaleString("en-IN")}
        </div>
        <div className={clsx("flex items-center gap-1 font-medium px-2 py-1 rounded bg-slate-950/30", isPositive ? "text-green-400" : "text-red-400")}>
          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          {stock.change}
        </div>
      </div>
    </motion.div>
  );
}
