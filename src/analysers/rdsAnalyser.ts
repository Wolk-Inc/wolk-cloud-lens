import type { CloudResource, Recommendation } from './ec2Analyser.js'

export function analyseDatabases(resources: CloudResource[]): Recommendation[] {
  return resources
    .filter((resource) => resource.type === 'database' && (resource.utilization ?? 100) < 50)
    .map((resource) => ({
      title: `Optimize database ${resource.id}`,
      summary: `Review sizing, backup retention, and reserved capacity options for this database workload.`,
      estimatedMonthlySavings: Math.round(resource.monthlyCost * 0.18),
      priority: 'medium',
    }))
}
