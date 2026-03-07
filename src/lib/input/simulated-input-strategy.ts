import FixtureRepository from '../fixtures/fixture-repository.js'
import InputStrategy from './input-strategy.js'

export default class SimulatedInputStrategy implements InputStrategy {
  constructor(private fixtureRepository: FixtureRepository, private fixtureId: string) {}

  async *inputs(): AsyncGenerator<string> {
    const fixture = await this.fixtureRepository.findOne(this.fixtureId)
    const messages = fixture.steps.map((step) => step.message)

    for await (const message of messages) {
      yield message
    }
  }
}
