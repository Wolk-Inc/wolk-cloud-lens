import { readFile } from 'node:fs/promises'
import type { CloudResource } from '../types.js'

export async function parseResourceFile(filePath: string): Promise<CloudResource[]> {
  const contents = await readFile(filePath, 'utf8')
  const parsed = JSON.parse(contents) as unknown

  if (!Array.isArray(parsed)) {
    throw new Error('Expected an array of cloud resources in the input JSON file.')
  }

  return parsed as CloudResource[]
}
