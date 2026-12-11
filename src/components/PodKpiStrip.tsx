import React from 'react';
import type { PodSummary } from '../engine/types';

interface PodKpiStripProps {
  summary: PodSummary;
}

export const PodKpiStrip: React.FC<PodKpiStripProps> = ({ summary }) => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-4 hover:border-black/20 dark:hover:border-white/20 transition-colors">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Monthly Pod Retainer
        </div>
        <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-neutral-900 dark:text-white">
          ${summary.monthlyRetainerUsd.toLocaleString('en-US')}
          <span className="text-xs font-normal text-neutral-500 dark:text-[#888888]">
            /mo
          </span>
        </div>
        <div className="mt-1 text-xs text-neutral-500 dark:text-[#888888] tabular-nums">
          vs ${summary.usDirectEquivalentUsd.toLocaleString('en-US')}/mo US direct
        </div>
      </div>

      <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-4 hover:border-black/20 dark:hover:border-white/20 transition-colors">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Client Cost Savings
        </div>
        <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
          {summary.savingsPct}%
        </div>
        <div className="mt-1 text-xs text-neutral-500 dark:text-[#888888] tabular-nums">
          ${summary.monthlySavingsUsd.toLocaleString('en-US')}/mo saved
        </div>
      </div>

      <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-4 hover:border-black/20 dark:hover:border-white/20 transition-colors">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Monthly Engineering Capacity
        </div>
        <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-[#0070F3]">
          {summary.totalMonthlyHours.toLocaleString('en-US')} hrs
        </div>
        <div className="mt-1 text-xs text-neutral-500 dark:text-[#888888] tabular-nums">
          {summary.totalEngineers} dedicated specialist(s)
        </div>
      </div>

      <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-4 hover:border-black/20 dark:hover:border-white/20 transition-colors">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Overlap &amp; Compliance
        </div>
        <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-neutral-900 dark:text-white">
          {summary.overlapWindowHours}h / day
        </div>
        <div className="mt-1 text-xs text-neutral-500 dark:text-[#888888]">
          {summary.slaLabel}
        </div>
      </div>
    </section>
  );
};
