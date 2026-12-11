import type { ClientEngagement, PodRole } from '../engine/types';

export const POD_ROLES: PodRole[] = [
  {
    id: 'cloud-architect',
    title: 'Principal Cloud / AWS Architect',
    specialty: 'AWS · Kubernetes · SOC2 / HIPAA',
    monthlyRetainerUsd: 5200,
    usDirectMonthlyUsd: 16500,
    monthlyCapacityHours: 160,
  },
  {
    id: 'senior-fullstack',
    title: 'Senior React / Node / TypeScript Eng',
    specialty: 'Next.js · GraphQL · Postgres',
    monthlyRetainerUsd: 3800,
    usDirectMonthlyUsd: 13200,
    monthlyCapacityHours: 160,
  },
  {
    id: 'ai-llm-eng',
    title: 'Applied AI / LLM Engineer',
    specialty: 'Python · RAG · LangChain · Evals',
    monthlyRetainerUsd: 4400,
    usDirectMonthlyUsd: 15400,
    monthlyCapacityHours: 160,
  },
  {
    id: 'qa-sdet',
    title: 'QA Automation SDET',
    specialty: 'Playwright · Cypress · API Load',
    monthlyRetainerUsd: 2600,
    usDirectMonthlyUsd: 9800,
    monthlyCapacityHours: 160,
  },
  {
    id: 'devops-sre',
    title: 'DevOps & Release SRE',
    specialty: 'Terraform · GitHub Actions · Datadog',
    monthlyRetainerUsd: 3600,
    usDirectMonthlyUsd: 12800,
    monthlyCapacityHours: 160,
  },
];

export const CLIENT_ENGAGEMENTS: ClientEngagement[] = [
  {
    id: 'us-healthtech',
    shortLabel: 'US HealthTech',
    title: 'US HIPAA Cloud & Patient Portal Modernization Pod',
    timezoneLabel: 'EST ↔ IST (4h Daily Overlap)',
    defaultCounts: {
      'cloud-architect': 1,
      'senior-fullstack': 2,
      'ai-llm-eng': 0,
      'qa-sdet': 1,
      'devops-sre': 1,
    },
  },
  {
    id: 'uk-fintech',
    shortLabel: 'UK FinTech',
    title: 'London Open-Banking React & Microservices Pod',
    timezoneLabel: 'GMT ↔ IST (5h Daily Overlap)',
    defaultCounts: {
      'cloud-architect': 0,
      'senior-fullstack': 3,
      'ai-llm-eng': 1,
      'qa-sdet': 1,
      'devops-sre': 0,
    },
  },
  {
    id: 'apac-data-ai',
    shortLabel: 'Enterprise AI',
    title: 'Enterprise RAG Copilot & Data Lakehouse Pod',
    timezoneLabel: 'SGT ↔ IST (6h Daily Overlap)',
    defaultCounts: {
      'cloud-architect': 1,
      'senior-fullstack': 1,
      'ai-llm-eng': 2,
      'qa-sdet': 1,
      'devops-sre': 0,
    },
  },
];
