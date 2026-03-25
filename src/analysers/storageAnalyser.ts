import type { CloudResource, Recommendation } from '../types.js'

export function analyseStorage(resources: CloudResource[]): Recommendation[] {
  const recommendations: Recommendation[] = []

  for (const resource of resources) {
    if (resource.type === 'storage' && resource.storageClass === 'hot' && (resource.utilization ?? 100) < 45) {
      const estimatedMonthlySavings = Math.round(resource.monthlyCost * 0.22)
      recommendations.push({
        resourceId: resource.id,
        category: 'storage-tiering',
        title: `Move ${resource.id} to a lower-cost storage tier`,
        summary:
          'Hot storage is being used for a workload with low access patterns. This is usually a strong candidate for infrequent or archive tiers.',
        recommendedAction: 'Review lifecycle rules and move cold objects into infrequent access or archive storage.',
        estimatedMonthlySavings,
        estimatedAnnualSavings: estimatedMonthlySavings * 12,
        priority: 'medium',
      })
    }

    if (resource.type === 'storage' && (resource.idleDays ?? 0) >= 45) {
      const estimatedMonthlySavings = Math.round(resource.monthlyCost * 0.5)
      recommendations.push({
        resourceId: resource.id,
        category: 'backup-hygiene',
        title: `Review idle storage or snapshots for ${resource.id}`,
        summary:
          'The dataset appears idle for more than 45 days, which often signals orphaned snapshots, logs, or stale staging assets.',
        recommendedAction: 'Apply retention rules, archive stale backups, and delete unused buckets or volumes after owner approval.',
        estimatedMonthlySavings,
        estimatedAnnualSavings: estimatedMonthlySavings * 12,
        priority: 'high',
      })
    }
  }

  return recommendations
}

export function analyseNetwork(resources: CloudResource[]): Recommendation[] {
  return resources
    .filter((resource) => resource.type === 'network' && (resource.monthlyTransferGb ?? 0) > 1500)
    .map((resource) => {
      const estimatedMonthlySavings = Math.round(resource.monthlyCost * 0.18)
      return {
        resourceId: resource.id,
        category: 'network-egress' as const,
        title: `Reduce egress costs for ${resource.id}`,
        summary:
          'High egress patterns often benefit from CDN placement, regional affinity, private networking, or API caching to reduce repeated transfer costs.',
        recommendedAction: 'Benchmark CDN offload, cache hit ratio, and private connectivity alternatives for this traffic path.',
        estimatedMonthlySavings,
        estimatedAnnualSavings: estimatedMonthlySavings * 12,
        priority: 'medium' as const,
      }
    })
}
