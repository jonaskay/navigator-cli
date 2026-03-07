import {query, SDKMessage} from '@anthropic-ai/claude-agent-sdk'

import {CanonicalEvent} from './canonical-event.js'
import SDKAdapter from './sdk-adapter.js'

type ContentBlock = {text: string; type: 'text'}

export default class ClaudeAdapter implements SDKAdapter {
  async *send(prompt: string): AsyncGenerator<CanonicalEvent> {
    const stream = query({prompt})

    for await (const event of stream) {
      const mapped = this.mapEvent(event)
      if (mapped) {
        yield mapped
      } else {
        throw new Error(`Unknown event type: ${event.type}`)
      }
    }
  }

  private mapEvent(event: SDKMessage): CanonicalEvent | null {
    switch (event.type) {
      case 'assistant': {
        return {
          content: event.message.content.find((c: ContentBlock) => c.type === 'text').text,
          type: 'sdk.message.received',
        }
      }

      case 'rate_limit_event': {
        return {
          content: event.rate_limit_info.toString(),
          type: 'sdk.debug.received',
        }
      }

      case 'result': {
        if (event.subtype === 'success') {
          return {
            type: 'sdk.work.completed',
          }
        }

        return null
      }

      case 'system': {
        if (event.subtype === 'init') {
          return {
            type: 'sdk.init.started',
          }
        }

        return null
      }

      default: {
        return null
      }
    }
  }
}
