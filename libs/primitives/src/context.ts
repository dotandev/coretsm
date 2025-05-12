import { ApplicationId, Hash, HashError, PublicKey } from "..";
import bs58 from 'bs58';

export class InvalidContextId extends Error {
  constructor(cause: HashError) {
    super(cause.message);
    this.name = 'InvalidContextId';
  }
}

export class ContextId {
  private readonly hash: Hash;

  constructor(hash: Hash) {
    this.hash = hash;
  }

  static fromBytes(bytes: Uint8Array): ContextId {
    return new ContextId(new Hash(bytes));
  }

  asBytes(): Uint8Array {
    return this.hash.asBytes();
  }

  asStr(): string {
    return this.hash.asStr();
  }

  static fromString(s: string): ContextId {
    try {
      return new ContextId(Hash.fromString(s));
    } catch (err) {
      if (err instanceof HashError) {
        throw new InvalidContextId(err);
      }
      throw err;
    }
  }

  toString(): string {
    return this.hash.toString();
  }

  equals(other: ContextId): boolean {
    return this.hash.equals(other.hash);
  }

  toJSON(): string {
    return this.hash.toJSON();
  }
}

export class ContextInvitationPayload {
  private readonly data: Uint8Array;

  constructor(data: Uint8Array) {
    this.data = data;
  }


  static fromString(s: string): ContextInvitationPayload {
    try {
      const data = bs58.decode(s);
      return new ContextInvitationPayload(data);
    } catch (err) {
      throw new Error(`Invalid context invitation payload: ${err}`);
    }
}

  getData(): Uint8Array {
    return this.data;
  }

  static new(
    contextId: ContextId,
    inviteeId: PublicKey,
    protocol: string,
    network: string,
    contractId: string
  ): ContextInvitationPayload {

    const encoder = new TextEncoder();
    
    const contextBytes = contextId.asBytes();
    const inviteeBytes = inviteeId.asBytes();
    const protocolBytes = encoder.encode(protocol);
    const networkBytes = encoder.encode(network);
    const contractBytes = encoder.encode(contractId);
    
    const data = new Uint8Array([
      ...contextBytes,
      ...inviteeBytes,
      ...protocolBytes,
      ...networkBytes,
      ...contractBytes
    ]);
    
    return new ContextInvitationPayload(data);
  }

  toString(): string {
    return bs58.encode(this.data);
  }

  toJSON(): string {
    return this.toString();
  }
}

export class Context {
  readonly id: ContextId;
  readonly applicationId: ApplicationId;
  readonly rootHash: Hash;

  constructor(id: ContextId, applicationId: ApplicationId, rootHash: Hash) {
    this.id = id;
    this.applicationId = applicationId;
    this.rootHash = rootHash;
  }
}

export interface ContextConfigParams {
  protocol: string;
  networkId: string;
  contractId: string;
  proxyContract: string;
  applicationRevision: bigint;
  membersRevision: bigint;
}