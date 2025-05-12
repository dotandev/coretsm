import bs58 from 'bs58';

export class HashError extends Error {
  constructor(message: string, public readonly cause?: Error) {
    super(message);
    this.name = 'HashError';
  }

  static InvalidLength(): HashError {
    return new HashError('invalid hash length');
  }

  static DecodeError(err: Error): HashError {
    return new HashError('invalid base58', err);
  }
}

export class Hash {
  private readonly bytes: Uint8Array;
  private cachedStr: string | null = null;

  static readonly BYTES_LEN = 32;
  static readonly MAX_STR_LEN = Math.floor((Hash.BYTES_LEN + 1) * 4 / 3);

  constructor(bytes: Uint8Array) {
    if (bytes.length !== Hash.BYTES_LEN) {
      throw HashError.InvalidLength();
    }
    this.bytes = bytes;
  }


  static new(data: Uint8Array): Hash {
    // const hash = createHash('sha256').update(data).digest();
    // const hash = crypto.subtle.digest('SHA-256', data)
    // let hashToByteArray = new Uint8Array(hash);   
    return new Hash(data);
  }


  static hashJson<T>(data: T): Hash {
    const json = JSON.stringify(data);
    return Hash.new(new TextEncoder().encode(json));
  }

  asBytes(): Uint8Array {
    return this.bytes;
  }

  asStr(): string {
    if (!this.cachedStr) {
      this.cachedStr = bs58.decode(this.bytes as unknown as string) as string;
      if (this.cachedStr.length > Hash.MAX_STR_LEN) {
        throw HashError.InvalidLength();
      }
      this.cachedStr = bs58.encode(this.bytes);
    }
    return this.cachedStr;
  }

  equals(other: Hash): boolean {
    if (this.bytes.length !== other.bytes.length) return false;
    
    for (let i = 0; i < this.bytes.length; i++) {
      if (this.bytes[i] !== other.bytes[i]) return false;
    }
    
    return true;
  }

  static fromString(s: string): Hash {
    try {
      const bytes = bs58.decode(s);
      if (bytes.length !== Hash.BYTES_LEN) {
        throw HashError.InvalidLength();
      }
      return new Hash(bytes);
    } catch (err) {
      if (err instanceof HashError) throw err;
      throw HashError.DecodeError(err instanceof Error ? err : new Error(String(err)));
    }
  }

  toJSON(): string {
    return this.asStr();
  }

  toString(): string {
    return this.asStr();
  }
}