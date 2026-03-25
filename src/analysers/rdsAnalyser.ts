import type { CloudResource, Recommendation } from '../types.js'

export function analyseDatabases(resources: CloudResource[]): Recommendation[] {
  const recommendations: Recommendation[] = []

  for (const resource of resources) {
    if (resource.type !== 'database') {
      continue
    }

    if ((resource.utilization ?? 100) < 50) {
      const estimatedMonthlySavings = Math.round(resource.monthlyCost * 0.18)
      recommendations.push({
        resourceId: resource.id,
        category: 'database-optimization',
        title: `Optimize database ${resource.id}`,
        summary:
          'This database runs below 50% utilization, which usually means there is room to right-size compute, storage, or HA settings.',
        recommendedAction: 'Review instance class, storage allocation, and Multi-AZ posture against the workload SLA.',
        estimatedMonthlySavings,
        estimatedAnnualSavings: estimatedMonthlySavings * 12,
        priority: 'medium',
      })
    }

    if ((resource.backupRetentionDays ?? 0) > 21) {
      const estimatedMonthlySavings = Math.round(resource.monthlyCost * 0.08)
      recommendations.push({
        resourceId: resource.id,
        category: 'backup-hygiene',
        title: `Trim backup retention for ${resource.id}`,
        summary:
          'Long retention windows can materially increase snapshot spend when they exceed compliance or recovery requirements.',
        recommendedAction: 'Align backup retention with policy and archive older snapshots into cheaper long-term storage.',
        estimatedMonthlySavings,
        estimatedAnnualSavings: estimatedMonthlySavings * 12,
        priority: 'low',
      })
    }
  }

  return recommendations
}
