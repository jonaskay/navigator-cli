import {Codex, Thread} from '@openai/codex-sdk'

import Terminal from './terminal.js'

export default class Agent {
  terminal: Terminal
  thread: Thread

  constructor(terminal: Terminal) {
    const codex = new Codex({
      config: {sandbox_mode: 'workspace-write'},
    })
    this.thread = codex.startThread()

    this.terminal = terminal
  }

  async run(prompt: string) {
    const {events} = await this.thread.runStreamed(prompt)
    for await (const event of events) {
      switch (event.type) {
        case 'turn.started':
          this.terminal.write('Generating...\n\n')
          break
        case 'item.completed': {
          const item = event.item
          if (item.type === 'agent_message') {
            this.terminal.write(item.text)
          }
          break
        }
      }
    }
  }
}
