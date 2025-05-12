
export class InvalidAlias extends Error {
    static readonly MAX_LENGTH = 50;
  
    constructor(message: string) {
      super(`invalid alias: ${message}`);
      this.name = 'InvalidAlias';
    }
  
    static TooLong(): InvalidAlias {
      return new InvalidAlias(`exceeds maximum length of ${InvalidAlias.MAX_LENGTH} characters`);
    }
  }
  
  export interface ScopedAlias<S> {
    type: 'ScopedAlias';
    scope: S;
  }
  
  export class Alias<T> {
    private readonly value: string;
    
    private constructor(value: string) {
      this.value = value;
    }
  
    static fromString<T>(s: string): Alias<T> {
      if (s.length > InvalidAlias.MAX_LENGTH) {
        throw InvalidAlias.TooLong();
      }
      return new Alias<T>(s);
    }
  
    asStr(): string {
      return this.value;
    }
  
    toString(): string {
      return this.value;
    }

    [Symbol.for('nodejs.util.inspect.custom')](): string {
      return `Alias("${this.value}")`;
    }

    equals(other: Alias<T>): boolean {
      return this.value === other.value;
    }

    fromBytes<T>(bytes: Uint8Array): Alias<T> {
      const str = new TextDecoder().decode(bytes);
      return Alias.fromString(str);
    }
    
    toJSON(): string {
      return this.value;
    }
  }