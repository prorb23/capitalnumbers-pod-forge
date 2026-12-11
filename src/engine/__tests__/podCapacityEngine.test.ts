import { describe, expect, it } from 'vitest';
import { CLIENT_ENGAGEMENTS, POD_ROLES } from '../../data/podProfiles';
import { evaluatePodCapacity } from '../podCapacityEngine';

describe('podCapacityEngine', () => {
  const usHealth = CLIENT_ENGAGEMENTS[0];

  it('computes retainer, 60%+ savings, and monthly hours for default pod', () => {
    const summary = evaluatePodCapacity(
      usHealth,
      POD_ROLES,
      usHealth.defaultCounts,
      4,
      '99.95%'
    );
    expect(summary.totalEngineers).toBe(5);
    expect(summary.totalMonthlyHours).toBe(800);
    expect(summary.savingsPct).toBeGreaterThanOrEqual(65);
    expect(summary.briefMarkdown).toContain(
      'Capital Numbers Dedicated Pod Proposal — US HealthTech'
    );
  });

  it('handles zero engineers gracefully', () => {
    const empty = evaluatePodCapacity(usHealth, POD_ROLES, {}, 4, '99.9%');
    expect(empty.totalEngineers).toBe(0);
    expect(empty.monthlyRetainerUsd).toBe(0);
    expect(empty.savingsPct).toBe(0);
  });
});
