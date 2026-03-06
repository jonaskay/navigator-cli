import Console from './console.js'
import ClaudeAdapter from './engine/claude-adapter.js'
import CodexAdapter from './engine/codex-adapter.js'
import SDKAdapter, {SDKAdapterType} from './engine/sdk-adapter.js'

export default class App {
  console: Console
  sdk: null | SDKAdapter = null

  constructor(sdk: SDKAdapterType) {
    switch (sdk) {
      case 'claude': {
        this.sdk = new ClaudeAdapter()
        break
      }

      case 'codex': {
        this.sdk = new CodexAdapter()
        break
      }

      default: {
        throw new Error(`Unknown SDK: ${sdk}`)
      }
    }

    this.console = new Console()
  }

  async start() {
    const run = async (): Promise<void> => {
      const input = await this.console.send()
      if (input === null) return

      const trimmed = input.trim()
      if (!trimmed) return run()

      if (!this.sdk) {
        throw new Error('SDK not initialized')
      }

      console.log('Sending prompt to SDK:', trimmed)

      for await (const event of this.sdk.send(trimmed)) {
        switch (event.type) {
          case 'agent_message': {
            this.console.write(event.content)
            break
          }

          default: {
            throw new Error(`Unknown event type: ${event.type}`)
          }
        }
      }

      return run()
    }

    try {
      await run()
    } finally {
      this.console.close()
    }
  }
}
