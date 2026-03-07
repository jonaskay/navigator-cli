import {Codex, Thread, ThreadEvent} from '@openai/codex-sdk'

import {CanonicalEvent} from './canonical-event.js'
import SDKAdapter from './sdk-adapter.js'

export default class CodexAdapter implements SDKAdapter {
  thread: Thread

  constructor() {
    const codex = new Codex({
      // eslint-disable-next-line camelcase
      config: {sandbox_mode: 'workspace-write'},
    })

    this.thread = codex.startThread()
  }

  async *send(prompt: string): AsyncGenerator<CanonicalEvent> {
    const stream = (await this.thread.runStreamed(prompt)).events

    for await (const event of stream) {
      const mapped = this.mapEvent(event)
      if (mapped) {
        yield mapped
      } else {
        throw new Error(`Unknown event type: ${event.type}`)
      }
    }
  }

  private mapEvent(event: ThreadEvent): CanonicalEvent | null {
    switch (event.type) {
      case 'item.completed': {
        const {item} = event
        if (item.type === 'agent_message') {
          return {content: item.text, type: 'sdk.message.received'}
        }

        return null
      }

      case 'thread.started': {
        return {type: 'sdk.init.started'}
      }

      case 'turn.completed': {
        return {type: 'sdk.work.completed'}
      }

      case 'turn.started': {
        return {type: 'sdk.work.started'}
      }

      default: {
        return null
      }
    }
  }
}
