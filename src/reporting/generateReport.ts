import type { Recommendation } from '../analysers/ec2Analyser.js'

export function generateMarkdownReport(recommendations: Recommendation[]) {
  const total = recommendations.reduce((sum, item) => sum + item.estimatedMonthlySavings, 0)

  return [
    '# wolk-cloud-lens report',
    '',
    `Estimated monthly savings: $${total}`,
    '',
    ...recommendations.map(
      (item) => `- **${item.title}** (${item.priority}) — ${item.summary} Estimated monthly savings: $${item.estimatedMonthlySavings}.`,
    ),
  ].join('\n')
}
