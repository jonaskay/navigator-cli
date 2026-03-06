import {CanonicalEvent} from './canonical-event.js'

export const SDKAdapterTypes = ['claude', 'codex'] as const
export type SDKAdapterType = (typeof SDKAdapterTypes)[number]

export default interface SDKAdapter {
  send(prompt: string): AsyncGenerator<CanonicalEvent>
}
