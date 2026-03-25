import { readFile } from 'node:fs/promises'
import type { CloudResource } from '../analysers/ec2Analyser.js'

export async function parseResourceFile(filePath: string): Promise<CloudResource[]> {
  const contents = await readFile(filePath, 'utf8')
  return JSON.parse(contents) as CloudResource[]
}
