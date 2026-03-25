import type { Recommendation, RecommendationSummary } from '../types.js'

export function summarizeRecommendations(recommendations: Recommendation[]): RecommendationSummary {
  return recommendations.reduce<RecommendationSummary>(
    (summary, item) => {
      summary.totalMonthlySavings += item.estimatedMonthlySavings
      summary.totalAnnualSavings += item.estimatedAnnualSavings
      summary.recommendationCount += 1
      summary.byPriority[item.priority] += 1
      summary.byCategory[item.category] = (summary.byCategory[item.category] ?? 0) + 1
      return summary
    },
    {
      totalMonthlySavings: 0,
      totalAnnualSavings: 0,
      recommendationCount: 0,
      byPriority: { high: 0, medium: 0, low: 0 },
      byCategory: {},
    },
  )
}

export function generateMarkdownReport(recommendations: Recommendation[]) {
  const summary = summarizeRecommendations(recommendations)

  return [
    '# wolk-cloud-lens report',
    '',
    `Estimated monthly savings: $${summary.totalMonthlySavings}`,
    `Estimated annual savings: $${summary.totalAnnualSavings}`,
    `Recommendations identified: ${summary.recommendationCount}`,
    '',
    '## Priority split',
    '',
    `- High: ${summary.byPriority.high}`,
    `- Medium: ${summary.byPriority.medium}`,
    `- Low: ${summary.byPriority.low}`,
    '',
    '## Category split',
    '',
    ...Object.entries(summary.byCategory).map(([category, count]) => `- ${category}: ${count}`),
    '',
    '## Recommendations',
    '',
    ...recommendations.map(
      (item) =>
        `- **${item.title}** (${item.priority}) — ${item.summary} Recommended action: ${item.recommendedAction} Estimated monthly savings: $${item.estimatedMonthlySavings}.`,
    ),
  ].join('\n')
}
