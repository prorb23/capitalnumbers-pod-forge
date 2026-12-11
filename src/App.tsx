import { useEffect, useMemo, useState } from 'react';
import { CLIENT_ENGAGEMENTS, POD_ROLES } from './data/podProfiles';
import { evaluatePodCapacity } from './engine/podCapacityEngine';
import type { EngagementId } from './engine/types';
import { PodForgeHeader } from './components/PodForgeHeader';
import { PodKpiStrip } from './components/PodKpiStrip';
import { PodRosterPanel } from './components/PodRosterPanel';
import { EngagementBriefPanel } from './components/EngagementBriefPanel';

export function App() {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [selectedId, setSelectedId] = useState<EngagementId>(
    CLIENT_ENGAGEMENTS[0].id
  );
  const [counts, setCounts] = useState<Record<string, number>>(
    CLIENT_ENGAGEMENTS[0].defaultCounts
  );
  const [overlapWindowHours, setOverlapWindowHours] = useState<number>(4);
  const [slaTier, setSlaTier] = useState<'99.9%' | '99.95%'>('99.95%');

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [isDark]);

  const engagement = useMemo(
    () =>
      CLIENT_ENGAGEMENTS.find((e) => e.id === selectedId) ??
      CLIENT_ENGAGEMENTS[0],
    [selectedId]
  );

  const handleSelectEngagement = (id: EngagementId) => {
    const next =
      CLIENT_ENGAGEMENTS.find((e) => e.id === id) ?? CLIENT_ENGAGEMENTS[0];
    setSelectedId(next.id);
    setCounts({ ...next.defaultCounts });
  };

  const summary = useMemo(
    () =>
      evaluatePodCapacity(
        engagement,
        POD_ROLES,
        counts,
        overlapWindowHours,
        slaTier
      ),
    [engagement, counts, overlapWindowHours, slaTier]
  );

  return (
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-black dark:text-[#EDEDED] flex flex-col transition-colors duration-150">
      <PodForgeHeader
        engagements={CLIENT_ENGAGEMENTS}
        selectedId={engagement.id}
        onSelectEngagement={handleSelectEngagement}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
      />

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5 flex-1">
        <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <div className="text-[11px] font-mono text-neutral-500 dark:text-[#888888]">
              {engagement.timezoneLabel}
            </div>
            <h1 className="mt-0.5 text-base sm:text-lg font-semibold tracking-tight text-neutral-900 dark:text-white">
              {engagement.title}
            </h1>
          </div>
        </div>

        <PodKpiStrip summary={summary} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <PodRosterPanel
              roles={POD_ROLES}
              counts={counts}
              onAdjustCount={(roleId, delta) =>
                setCounts((prev) => ({
                  ...prev,
                  [roleId]: Math.max(0, (prev[roleId] ?? 0) + delta),
                }))
              }
              overlapWindowHours={overlapWindowHours}
              onOverlapChange={setOverlapWindowHours}
              slaTier={slaTier}
              onSlaChange={setSlaTier}
            />
          </div>
          <div className="lg:col-span-5">
            <EngagementBriefPanel summary={summary} />
          </div>
        </div>
      </main>

      <footer className="border-t border-black/[0.08] dark:border-white/[0.08] py-4 text-center text-xs text-neutral-500 dark:text-[#666666]">
        Capital Numbers PodForge · Dedicated Engineering Pod &amp; SLA Simulator built for{' '}
        <a
          href="https://www.capitalnumbers.com"
          target="_blank"
          rel="noreferrer"
          className="text-neutral-900 dark:text-[#EDEDED] hover:underline"
        >
          Capital Numbers
        </a>
      </footer>
    </div>
  );
}

export default App;
