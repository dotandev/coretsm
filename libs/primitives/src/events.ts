import { ContextId, Hash } from "..";

export class ExecutionEvent {
  readonly kind: string;
  readonly data: Uint8Array;

  constructor(kind: string, data: Uint8Array) {
    this.kind = kind;
    this.data = data;
  }
}

export class ExecutionEventPayload {
  readonly events: ExecutionEvent[];

  constructor(events: ExecutionEvent[]) {
    this.events = events;
  }
}

export class StateMutationPayload {
  readonly newRoot: Hash;

  constructor(newRoot: Hash) {
    this.newRoot = newRoot;
  }
}

export type ContextEventPayload =
  | { type: 'StateMutations', data: StateMutationPayload }
  | { type: 'ExecutionEvent', data: ExecutionEventPayload };

export class ContextEvent {
  readonly contextId: ContextId;
  readonly payload: ContextEventPayload;

  constructor(contextId: ContextId, payload: ContextEventPayload) {
    this.contextId = contextId;
    this.payload = payload;
  }
}

export type NodeEvent = 
  | { type: 'Context', data: ContextEvent };
