import { Command } from 'commander'
import { parseResourceFile } from '../parsers/jsonParser.js'
import { analyseCompute } from '../analysers/ec2Analyser.js'
import { analyseDatabases } from '../analysers/rdsAnalyser.js'
import { analyseNetwork, analyseStorage } from '../analysers/storageAnalyser.js'
import { generateMarkdownReport, summarizeRecommendations } from '../reporting/generateReport.js'

function buildRecommendations(file: string) {
  return parseResourceFile(file).then((resources) => [
    ...analyseCompute(resources),
    ...analyseDatabases(resources),
    ...analyseStorage(resources),
    ...analyseNetwork(resources),
  ])
}

const program = new Command()

program
  .command('analyse')
  .requiredOption('-f, --file <path>')
  .option('--format <format>', 'json or markdown', 'json')
  .action(async ({ file, format }) => {
    const recommendations = await buildRecommendations(file)
    if (format === 'markdown') {
      console.log(generateMarkdownReport(recommendations))
      return
    }

    console.log(JSON.stringify({ summary: summarizeRecommendations(recommendations), recommendations }, null, 2))
  })

program
  .command('report')
  .requiredOption('-f, --file <path>')
  .option('--format <format>', 'report format', 'markdown')
  .action(async ({ file, format }) => {
    const recommendations = await buildRecommendations(file)
    if (format === 'json') {
      console.log(JSON.stringify({ summary: summarizeRecommendations(recommendations), recommendations }, null, 2))
      return
    }

    console.log(generateMarkdownReport(recommendations))
  })

program.parse()
