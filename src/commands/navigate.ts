import {Command} from '@oclif/core'

import Session from '../lib/session.js'

export default class Navigate extends Command {
  static description = 'Start a navigation session'
  static examples = ['<%= config.bin %> <%= command.id %>']

  async run(): Promise<void> {
    const session = new Session()
    await session.start()
  }
}
