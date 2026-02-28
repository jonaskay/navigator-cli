import {Codex, Thread} from '@openai/codex-sdk'

import Terminal from './terminal/terminal.js'

export default class Agent {
  terminal: Terminal
  thread: Thread

  constructor(terminal: Terminal) {
    const codex = new Codex({
      // eslint-disable-next-line camelcase
      config: {sandbox_mode: 'workspace-write'},
    })
    this.thread = codex.startThread()

    this.terminal = terminal
  }

  async run(prompt: string) {
    const {events} = await this.thread.runStreamed(prompt)
    for await (const event of events) {
      switch (event.type) {
        case 'item.completed': {
          const {item} = event
          if (item.type === 'agent_message') {
            this.terminal.write(item.text)
          }

          break
        }

        case 'turn.started': {
          this.terminal.write('Navigating...\n\n')
          break
        }
      }
    }
  }
}
