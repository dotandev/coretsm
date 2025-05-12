import { Hash, HashError } from "..";

export class InvalidBlobId extends Error {
    constructor(cause: HashError) {
      super(cause.message);
      this.name = 'InvalidBlobId';
    }
  }
  
  export class BlobId {
    private readonly hash: Hash;
  
    constructor(hash: Hash) {
      this.hash = hash;
    }
  
    static fromBytes(bytes: Uint8Array): BlobId {
      return new BlobId(new Hash(bytes));
    }

    asBytes(): Uint8Array {
      return this.hash.asBytes();
    }

    asStr(): string {
      return this.hash.asStr();
    }
  
    static fromString(s: string): BlobId {
      try {
        return new BlobId(Hash.fromString(s));
      } catch (err) {
        if (err instanceof HashError) {
          throw new InvalidBlobId(err);
        }
        throw err;
      }
    }

    toString(): string {
      return this.hash.toString();
    }
  
    equals(other: BlobId): boolean {
      return this.hash.equals(other.hash);
    }

    toJSON(): string {
      return this.hash.toJSON();
    }
  }