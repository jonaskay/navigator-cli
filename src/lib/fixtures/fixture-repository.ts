import {AgentInput} from './agent-input-schema.js'

export default interface FixtureRepository {
  findAll(): Promise<string[]>
  findOne(id: string): Promise<AgentInput>
}
