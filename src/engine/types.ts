export type EngagementId = 'us-healthtech' | 'uk-fintech' | 'apac-data-ai';

export interface PodRole {
  id: string;
  title: string;
  specialty: string;
  monthlyRetainerUsd: number;
  usDirectMonthlyUsd: number;
  monthlyCapacityHours: number;
}

export interface ClientEngagement {
  id: EngagementId;
  shortLabel: string;
  title: string;
  timezoneLabel: string;
  defaultCounts: Record<string, number>;
}

export interface PodSummary {
  totalEngineers: number;
  monthlyRetainerUsd: number;
  usDirectEquivalentUsd: number;
  monthlySavingsUsd: number;
  savingsPct: number;
  totalMonthlyHours: number;
  overlapWindowHours: number;
  slaLabel: string;
  briefMarkdown: string;
}
