export type CanonicalEvent =
  | {content: string; type: 'sdk.debug.received'}
  | {content: string; type: 'sdk.message.received'}
  | {type: 'sdk.init.started'}
  | {type: 'sdk.work.completed'}
  | {type: 'sdk.work.started'}
