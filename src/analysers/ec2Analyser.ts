export type CloudResource = {
  id: string
  type: 'compute' | 'database' | 'storage' | 'network'
  monthlyCost: number
  utilization?: number
}

export type Recommendation = {
  title: string
  summary: string
  estimatedMonthlySavings: number
  priority: 'high' | 'medium' | 'low'
}

export function analyseCompute(resources: CloudResource[]): Recommendation[] {
  return resources
    .filter((resource) => resource.type === 'compute' && (resource.utilization ?? 100) < 40)
    .map((resource) => ({
      title: `Right-size ${resource.id}`,
      summary: `Utilization is below 40%, so this workload is a candidate for smaller instance classes or autoscaling controls.`,
      estimatedMonthlySavings: Math.round(resource.monthlyCost * 0.25),
      priority: 'high',
    }))
}
