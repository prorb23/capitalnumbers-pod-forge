import type { ClientEngagement, PodRole, PodSummary } from './types';

/**
 * Computes dedicated engineering pod retainer, US/UK direct-hire savings,
 * sprint capacity hours, and an executive engagement brief.
 */
export function evaluatePodCapacity(
  engagement: ClientEngagement,
  roles: PodRole[],
  counts: Record<string, number>,
  overlapWindowHours: number,
  slaTier: '99.9%' | '99.95%'
): PodSummary {
  let totalEngineers = 0;
  let monthlyRetainerUsd = 0;
  let usDirectEquivalentUsd = 0;
  let totalMonthlyHours = 0;

  const activeLines: string[] = [];

  for (const role of roles) {
    const qty = Math.max(0, Math.floor(counts[role.id] ?? 0));
    if (qty === 0) continue;
    totalEngineers += qty;
    monthlyRetainerUsd += role.monthlyRetainerUsd * qty;
    usDirectEquivalentUsd += role.usDirectMonthlyUsd * qty;
    totalMonthlyHours += role.monthlyCapacityHours * qty;
    activeLines.push(
      `- ${qty}× ${role.title} ($${role.monthlyRetainerUsd.toLocaleString('en-US')}/mo each)`
    );
  }

  const monthlySavingsUsd = Math.max(
    0,
    usDirectEquivalentUsd - monthlyRetainerUsd
  );
  const savingsPct =
    usDirectEquivalentUsd > 0
      ? Math.round((monthlySavingsUsd / usDirectEquivalentUsd) * 100)
      : 0;

  const slaLabel = `${slaTier} Uptime · ISO 27001`;

  const briefMarkdown = `# Capital Numbers Dedicated Pod Proposal — ${engagement.shortLabel}

- **Engagement:** ${engagement.title}
- **Pod Size:** ${totalEngineers} Engineers (${totalMonthlyHours.toLocaleString('en-US')} hrs/mo)
- **Overlap Window:** ${overlapWindowHours}h/day (${engagement.timezoneLabel})
- **Monthly Retainer:** $${monthlyRetainerUsd.toLocaleString('en-US')}/mo (Save ${savingsPct}% vs. $${usDirectEquivalentUsd.toLocaleString('en-US')}/mo direct hire)
- **SLA:** ${slaLabel}

## Pod Composition
${activeLines.join('\n') || '- No roles selected'}
`;

  return {
    totalEngineers,
    monthlyRetainerUsd,
    usDirectEquivalentUsd,
    monthlySavingsUsd,
    savingsPct,
    totalMonthlyHours,
    overlapWindowHours,
    slaLabel,
    briefMarkdown,
  };
}
