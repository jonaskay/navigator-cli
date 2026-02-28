import Agent from '../agent.js'
import IssueStore from '../issue-store.js'
import {generateStartupPrompt} from '../prompts.js'
import Terminal from '../terminal.js'
import {SessionConfig} from './config.js'

export default class Session {
  agent: Agent
  issueStore: IssueStore
  terminal: Terminal

  constructor(config: SessionConfig) {
    this.terminal = new Terminal()
    this.agent = new Agent(this.terminal)

    this.issueStore = new IssueStore(config.issuesDirectory)

    if (this.issueStore.isEmpty()) {
      this.agent.run(generateStartupPrompt(config.issuesDirectory))
    }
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
