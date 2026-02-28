import Agent from '../agent.js'
import IssueStore from '../issue-store.js'
import {generateDonePrompt, generateNextPrompt, generateStartupPrompt} from '../prompts.js'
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
      this.agent.run(generateStartupPrompt(this.issueStore.directory))
    }
  }

  async start() {
    const run = async (): Promise<void> => {
      const input = await this.terminal.ask()
      if (input === null) return

      const trimmed = input.trim()
      if (!trimmed) return run()

      if (trimmed === 'done') {
        await this.agent.run(generateDonePrompt())
      }

      if (trimmed === 'next') {
        await this.agent.run(generateNextPrompt(this.issueStore.directory))
        return run()
      }

      await this.agent.run(trimmed)
      return run()
    }

    await run()
  }
}
