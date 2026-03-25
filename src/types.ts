export type ResourceType = 'compute' | 'database' | 'storage' | 'network'

export type CloudResource = {
  id: string
  type: ResourceType
  provider?: 'aws' | 'azure' | 'gcp'
  monthlyCost: number
  utilization?: number
  idleDays?: number
  purchaseModel?: 'on-demand' | 'reserved' | 'savings-plan'
  multiAz?: boolean
  backupRetentionDays?: number
  storageClass?: 'hot' | 'standard' | 'infrequent' | 'archive'
  monthlyTransferGb?: number
  engine?: string
  environment?: 'dev' | 'staging' | 'prod'
}

export type RecommendationCategory =
  | 'rightsizing'
  | 'commitment'
  | 'storage-tiering'
  | 'backup-hygiene'
  | 'network-egress'
  | 'database-optimization'

export type Recommendation = {
  resourceId: string
  category: RecommendationCategory
  title: string
  summary: string
  recommendedAction: string
  estimatedMonthlySavings: number
  estimatedAnnualSavings: number
  priority: 'high' | 'medium' | 'low'
}

export type RecommendationSummary = {
  totalMonthlySavings: number
  totalAnnualSavings: number
  recommendationCount: number
  byPriority: Record<'high' | 'medium' | 'low', number>
  byCategory: Partial<Record<RecommendationCategory, number>>
}
