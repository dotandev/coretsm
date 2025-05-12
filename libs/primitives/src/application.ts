
import { URL } from 'url';
import { BlobId } from './blobs';
import { HashError, Hash } from './hash';


export class InvalidApplicationId extends Error {
  constructor(cause: HashError) {
    super(cause.message);
    this.name = 'InvalidApplicationId';
  }
}

export class ApplicationId {
  private readonly hash: Hash;

  constructor(hash: Hash) {
    this.hash = hash;
  }

  static fromBytes(bytes: Uint8Array): ApplicationId {
    return new ApplicationId(new Hash(bytes));
  }

  asBytes(): Uint8Array {
    return this.hash.asBytes();
  }

  asStr(): string {
    return this.hash.asStr();
  }

  static fromString(s: string): ApplicationId {
    try {
      return new ApplicationId(Hash.fromString(s));
    } catch (err) {
      if (err instanceof HashError) {
        throw new InvalidApplicationId(err);
      }
      throw err;
    }
  }

  toString(): string {
    return this.hash.toString();
  }

  equals(other: ApplicationId): boolean {
    return this.hash.equals(other.hash);
  }

  toJSON(): string {
    return this.hash.toJSON();
  }
}

export class ApplicationSource {
  private readonly url: URL;

  constructor(url: URL) {
    this.url = url;
  }

  static fromString(s: string): ApplicationSource {
    return new ApplicationSource(new URL(s));
  }

  getURL(): URL {
    return this.url;
  }

  toString(): string {
    return this.url.toString();
  }

  toJSON(): string {
    return this.url.toString();
  }
}

export class Application {
  readonly id: ApplicationId;
  readonly blob: BlobId;
  readonly size: bigint;
  readonly source: ApplicationSource;
  readonly metadata: Uint8Array;

  constructor(
    id: ApplicationId,
    blob: BlobId,
    size: bigint,
    source: ApplicationSource,
    metadata: Uint8Array
  ) {
    this.id = id;
    this.blob = blob;
    this.size = size;
    this.source = source;
    this.metadata = metadata;
  }
}