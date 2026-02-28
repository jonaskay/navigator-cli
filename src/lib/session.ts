import Agent from './agent.js'
import {STARTUP_PROMPT} from './prompts.js'
import Terminal from './terminal.js'

export default class Session {
  agent: Agent
  terminal: Terminal

  constructor() {
    this.terminal = new Terminal()
    this.agent = new Agent(this.terminal)

    this.agent.run(STARTUP_PROMPT)
  }

  async start() {
    while (true) {
      const input = await this.terminal.ask()
      if (input === null) break

      const trimmed = input.trim()
      if (!trimmed) continue

      await this.agent.run(trimmed)
    }
  }
}
