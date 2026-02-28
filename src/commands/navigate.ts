import {Command} from '@oclif/core'

import config from '../lib/session/config.js'
import Session from '../lib/session/session.js'

export default class Navigate extends Command {
  static description = 'Start a navigation session'
  static examples = ['<%= config.bin %> <%= command.id %>']

  async run(): Promise<void> {
    await this.parse(Navigate)

    const session = new Session(config)
    await session.start()
  }
}
