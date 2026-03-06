import {Args, Command} from '@oclif/core'

import App from '../lib/app.js'
import {SDKAdapterType, SDKAdapterTypes} from '../lib/engine/sdk-adapter.js'

export default class Test extends Command {
  static args = {
    sdk: Args.string({description: 'SDK to use', options: SDKAdapterTypes.map((type) => type), required: true}),
  }
  static description = 'Start a test session'
  static examples = ['<%= config.bin %> <%= command.id %> <sdk>']

  async run(): Promise<void> {
    const {args} = await this.parse(Test)
    const {sdk} = args

    if (this.isValidSDKAdapter(sdk)) {
      const app = new App(sdk)
      await app.start()
    } else {
      throw new Error(`Invalid SDK: ${sdk}`)
    }
  }

  private isValidSDKAdapter(sdk: unknown): sdk is SDKAdapterType {
    return (SDKAdapterTypes as readonly unknown[]).includes(sdk)
  }
}
