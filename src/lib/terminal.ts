import * as readline from 'node:readline'

export default class Terminal {
  rl: readline.Interface

  constructor() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      terminal: true,
    })
  }

  ask(): Promise<string | null> {
    return new Promise((resolve) => {
      this.rl.question('\n> ', resolve)
    })
  }

  write(text: string) {
    process.stdout.write(text)
  }
}
