import fs from 'node:fs/promises'
import path from 'node:path'

import AgentInputSchema, {AgentInput} from './agent-input-schema.js'
import FixtureRepository from './fixture-repository.js'

export default class JsonFixtureRepository implements FixtureRepository {
  constructor(private dir: string) {}

  async findAll(): Promise<string[]> {
    const files = await fs.readdir(this.dir)
    return files.filter((f) => f.endsWith('.json')).map((f) => path.join(this.dir, f))
  }

  async findOne(id: string): Promise<AgentInput> {
    const file = path.join(this.dir, `${id}.json`)
    const raw = await fs.readFile(file, 'utf8')
    const parsed = JSON.parse(raw)
    const validated = AgentInputSchema.parse(parsed)

    return validated
  }
}
