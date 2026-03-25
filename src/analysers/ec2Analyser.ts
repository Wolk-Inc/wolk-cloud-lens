import type { CloudResource, Recommendation } from '../types.js'

export function analyseCompute(resources: CloudResource[]): Recommendation[] {
  const recommendations: Recommendation[] = []

  for (const resource of resources) {
    if (resource.type !== 'compute') {
      continue
    }

    if ((resource.utilization ?? 100) < 40) {
      const estimatedMonthlySavings = Math.round(resource.monthlyCost * 0.25)
      recommendations.push({
        resourceId: resource.id,
        category: 'rightsizing',
        title: `Right-size ${resource.id}`,
        summary:
          'Utilization is below 40%, so this workload is a candidate for smaller instance classes or tighter autoscaling thresholds.',
        recommendedAction: 'Benchmark one instance size down and review autoscaling floors for this workload.',
        estimatedMonthlySavings,
        estimatedAnnualSavings: estimatedMonthlySavings * 12,
        priority: 'high',
      })
    }

    if (
      resource.monthlyCost >= 900 &&
      (resource.purchaseModel === 'on-demand' || resource.purchaseModel === undefined) &&
      (resource.environment ?? 'prod') !== 'dev'
    ) {
      const estimatedMonthlySavings = Math.round(resource.monthlyCost * 0.17)
      recommendations.push({
        resourceId: resource.id,
        category: 'commitment',
        title: `Apply commitments to ${resource.id}`,
        summary:
          'The workload has enough steady-state spend to justify Savings Plans or reserved capacity, especially for production estates.',
        recommendedAction: 'Evaluate one-year commitments after confirming baseline utilization and uptime requirements.',
        estimatedMonthlySavings,
        estimatedAnnualSavings: estimatedMonthlySavings * 12,
        priority: 'medium',
      })
    }
  }

  return recommendations
}
