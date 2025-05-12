// import {} from 'crypto-js';
import { Hash, HashError } from './hash';
import { ContextId } from './context';

export class InvalidPrivateKey extends Error {
  constructor(cause: HashError) {
    super(cause.message);
    this.name = 'InvalidPrivateKey';
  }
}

export class InvalidPublicKey extends Error {
  constructor(cause: HashError) {
    super(cause.message);
    this.name = 'InvalidPublicKey';
  }
}

export class PrivateKey {
  private readonly hash: Hash;

  constructor(hash: Hash) {
    this.hash = hash;
  }

  static random(): PrivateKey {
    const bytes = crypto.getRandomValues(new Uint8Array(Hash.BYTES_LEN));
    return new PrivateKey(new Hash(bytes));
  }

  static fromBytes(bytes: Uint8Array): PrivateKey {
    return new PrivateKey(new Hash(bytes));
  }

  asBytes(): Uint8Array {
    return this.hash.asBytes();
  }

  asStr(): string {
    return this.hash.asStr();
  }

  publicKey(): PublicKey {
     return new PublicKey(this.hash);
  }

  static fromString(s: string): PrivateKey {
    try {
      return new PrivateKey(Hash.fromString(s));
    } catch (err) {
      if (err instanceof HashError) {
        throw new InvalidPrivateKey(err);
      }
      throw err;
    }
  }

  toString(): string {
    return this.hash.toString();
  }

  toJSON(): string {
    return this.hash.toJSON();
  }
}

export class PublicKey {
  private readonly hash: Hash;

  constructor(hash: Hash) {
    this.hash = hash;
  }


  static fromBytes(bytes: Uint8Array): PublicKey {
    return new PublicKey(new Hash(bytes));
  }

  asBytes(): Uint8Array {
    return this.hash.asBytes();
  }

  asStr(): string {
    return this.hash.asStr();
  }

  static fromString(s: string): PublicKey {
    try {
      return new PublicKey(Hash.fromString(s));
    } catch (err) {
      if (err instanceof HashError) {
        throw new InvalidPublicKey(err);
      }
      throw err;
    }
  }

  toString(): string {
    return this.hash.toString();
  }

  equals(other: PublicKey): boolean {
    return this.hash.equals(other.hash);
  }

  toJSON(): string {
    return this.hash.toJSON();
  }
}

export enum NearNetworkId {
  Mainnet = 'mainnet',
  Testnet = 'testnet',
}

export type NearNetworkIdType = NearNetworkId | string;


export type WalletType = 
  | { type: 'NEAR', networkId: NearNetworkIdType }
  | { type: 'ETH', chainId: bigint }
  | { type: 'STARKNET', walletName: string }
  | { type: 'ICP', canisterId: string, walletName: string };

export interface RootKey {
  signingKey: string;
  walletType: WalletType;
  walletAddress: string;
  createdAt: bigint;
}

export interface ClientKey {
  walletType: WalletType;
  signingKey: string;
  createdAt: bigint;
  contextId?: ContextId;
}

export interface ContextUser {
  userId: string;
  joinedAt: bigint;
}

export class Did {
  readonly id: string;
  readonly rootKeys: RootKey[];
  readonly clientKeys: ClientKey[];

  constructor(id: string, rootKeys: RootKey[], clientKeys: ClientKey[]) {
    this.id = id;
    this.rootKeys = rootKeys;
    this.clientKeys = clientKeys;
  }
}
