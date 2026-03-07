import {CanonicalEvent} from './canonical-event.js'

export default class SDKAdapterEmitter {
  emit(event: CanonicalEvent): void {
    console.log(event)
  }
}
