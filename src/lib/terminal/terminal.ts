import * as readline from 'node:readline'

import parseMarkdown from './markdown.js'

export default class Terminal {
  rl: readline.Interface

  constructor() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      terminal: true,
    })
  }

  ask(): Promise<null | string> {
    return new Promise((resolve) => {
      function onClose() {
        resolve(null)
      }

      this.rl.once('close', onClose)
      this.rl.question('\n> ', (answer) => {
        this.rl.removeListener('close', onClose)
        resolve(answer)
      })
    })
  }

  close() {
    this.rl.close()
  }

  write(text: string) {
    process.stdout.write(parseMarkdown(text))
  }
}
