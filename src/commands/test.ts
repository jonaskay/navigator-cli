import {Args, Command} from '@oclif/core'
import path from 'node:path'

import App from '../lib/app.js'
import ClaudeAdapter from '../lib/engine/claude-adapter.js'
import CodexAdapter from '../lib/engine/codex-adapter.js'
import SDKAdapterEmitter from '../lib/engine/sdk-adapter-emitter.js'
import SDKAdapter, {SDKAdapterType, SDKAdapterTypes} from '../lib/engine/sdk-adapter.js'
import JsonFixtureRepository from '../lib/fixtures/json-fixture-repository.js'
import SimulatedInputStrategy from '../lib/input/simulated-input-strategy.js'

export default class Test extends Command {
  static args = {
    fixture: Args.string({description: 'Fixture to use', required: true}),
    sdk: Args.string({description: 'SDK to use', options: SDKAdapterTypes.map((type) => type), required: true}),
  }
  static description = 'Start a test session'
  static examples = ['<%= config.bin %> <%= command.id %> hello codex']

  async run(): Promise<void> {
    const {args} = await this.parse(Test)
    const {fixture, sdk} = args

    if (this.isValidSDKAdapter(sdk)) {
      const fixtureRepository = new JsonFixtureRepository(path.join(process.cwd(), 'src', 'lib', 'fixtures', 'data'))
      let sdkAdapter: SDKAdapter
      if (sdk === 'claude') {
        sdkAdapter = new ClaudeAdapter()
      } else if (sdk === 'codex') {
        sdkAdapter = new CodexAdapter()
      } else {
        throw new Error(`Invalid SDK: ${sdk}`)
      }

      const app = new App(sdkAdapter, new SimulatedInputStrategy(fixtureRepository, fixture), new SDKAdapterEmitter())
      await app.start()
    } else {
      throw new Error(`Invalid SDK: ${sdk}`)
    }
  }

  private isValidSDKAdapter(sdk: unknown): sdk is SDKAdapterType {
    return (SDKAdapterTypes as readonly unknown[]).includes(sdk)
  }
}
