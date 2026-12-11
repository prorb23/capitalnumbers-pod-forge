import React from 'react';
import { Plus, Minus } from 'lucide-react';
import type { PodRole } from '../engine/types';

interface PodRosterPanelProps {
  roles: PodRole[];
  counts: Record<string, number>;
  onAdjustCount: (roleId: string, delta: number) => void;
  overlapWindowHours: number;
  onOverlapChange: (h: number) => void;
  slaTier: '99.9%' | '99.95%';
  onSlaChange: (s: '99.9%' | '99.95%') => void;
}

export const PodRosterPanel: React.FC<PodRosterPanelProps> = ({
  roles,
  counts,
  onAdjustCount,
  overlapWindowHours,
  onOverlapChange,
  slaTier,
  onSlaChange,
}) => {
  return (
    <section className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Dedicated Pod Roster &amp; SLA Controls
        </h2>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-xs text-neutral-600 dark:text-[#888888]">Overlap:</span>
            <input
              type="range"
              min={2}
              max={8}
              step={1}
              value={overlapWindowHours}
              onChange={(e) => onOverlapChange(Number(e.target.value))}
              aria-label="Daily timezone overlap hours"
              className="w-20 h-1.5 rounded-lg bg-neutral-200 dark:bg-neutral-800 appearance-none cursor-pointer accent-[#0070F3]"
            />
            <span className="font-mono text-xs font-semibold text-neutral-900 dark:text-white">
              {overlapWindowHours}h
            </span>
          </div>

          <select
            value={slaTier}
            onChange={(e) => onSlaChange(e.target.value as '99.9%' | '99.95%')}
            aria-label="SLA tier"
            className="rounded-md border border-black/[0.1] dark:border-white/[0.12] bg-white dark:bg-black px-2 py-1 text-xs font-mono text-neutral-900 dark:text-white"
          >
            <option value="99.9%">SLA 99.9%</option>
            <option value="99.95%">SLA 99.95%</option>
          </select>
        </div>
      </div>

      <div className="space-y-2.5">
        {roles.map((role) => {
          const qty = counts[role.id] ?? 0;
          return (
            <div
              key={role.id}
              className={`rounded-md border p-3.5 transition-colors flex items-center justify-between gap-3 ${
                qty > 0
                  ? 'border-[#0070F3]/45 bg-[#0070F3]/[0.05]'
                  : 'border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-black'
              }`}
            >
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-medium text-neutral-900 dark:text-white">
                  {role.title}
                </div>
                <div className="mt-0.5 text-[11px] font-mono text-neutral-500 dark:text-[#888888] tabular-nums">
                  {role.specialty} · ${role.monthlyRetainerUsd.toLocaleString('en-US')}/mo
                </div>
              </div>

              <div className="shrink-0 inline-flex items-center gap-2 rounded-md border border-black/[0.1] dark:border-white/[0.12] bg-neutral-50 dark:bg-[#111111] p-1">
                <button
                  type="button"
                  onClick={() => onAdjustCount(role.id, -1)}
                  disabled={qty === 0}
                  aria-label={`Remove ${role.title}`}
                  className="h-6 w-6 rounded flex items-center justify-center text-neutral-600 dark:text-neutral-300 hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-30"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="w-5 text-center font-mono tabular-nums text-xs font-semibold text-neutral-900 dark:text-white">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => onAdjustCount(role.id, 1)}
                  aria-label={`Add ${role.title}`}
                  className="h-6 w-6 rounded flex items-center justify-center text-[#0070F3] hover:bg-[#0070F3]/15"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
