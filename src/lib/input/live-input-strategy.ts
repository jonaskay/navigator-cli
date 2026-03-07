import * as readline from 'node:readline'

import InputStrategy from './input-strategy.js'

export default class LiveInputStrategy implements InputStrategy {
  private rl: readline.Interface

  constructor() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    })
  }

  async *inputs(): AsyncGenerator<string> {
    this.rl.setPrompt('> ')
    this.rl.prompt()

    try {
      for await (const line of this.rl) {
        if (line.trim() === '') {
          this.rl.prompt()
          continue
        }

        yield line
        this.rl.prompt()
      }
    } finally {
      this.rl.close()
    }
  }
}
