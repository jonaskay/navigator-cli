import * as readline from 'node:readline'

export default class Console {
  rl: readline.Interface

  constructor() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      terminal: true,
    })
  }

  close() {
    this.rl.close()
  }

  send(): Promise<null | string> {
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

  write(text: string) {
    process.stdout.write(text)
  }
}
