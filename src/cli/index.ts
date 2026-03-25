import { Command } from 'commander'
import { parseResourceFile } from '../parsers/jsonParser.js'
import { analyseCompute } from '../analysers/ec2Analyser.js'
import { analyseDatabases } from '../analysers/rdsAnalyser.js'
import { generateMarkdownReport } from '../reporting/generateReport.js'

const program = new Command()

program
  .command('analyse')
  .requiredOption('-f, --file <path>')
  .action(async ({ file }) => {
    const resources = await parseResourceFile(file)
    const recommendations = [...analyseCompute(resources), ...analyseDatabases(resources)]
    console.log(JSON.stringify({ recommendations }, null, 2))
  })

program
  .command('report')
  .requiredOption('-f, --file <path>')
  .option('--format <format>', 'report format', 'markdown')
  .action(async ({ file }) => {
    const resources = await parseResourceFile(file)
    const recommendations = [...analyseCompute(resources), ...analyseDatabases(resources)]
    console.log(generateMarkdownReport(recommendations))
  })

program.parse()
