import SDKAdapterEmitter from './engine/sdk-adapter-emitter.js'
import SDKAdapter from './engine/sdk-adapter.js'
import InputStrategy from './input/input-strategy.js'

export default class App {
  constructor(private sdk: SDKAdapter, private inputStrategy: InputStrategy, private emitter: SDKAdapterEmitter) {}

  async start() {
    for await (const input of this.inputStrategy.inputs()) {
      for await (const event of this.sdk.send(input)) {
        await this.emitter.emit(event)
      }
    }
  }
}
