
export interface Reflect {
    typeName(): string;
    is(typeName: string): boolean;
  }
  
  export abstract class ReflectBase implements Reflect {

    typeName(): string {
      return this.constructor.name;
    }

    is(typeName: string): boolean {
      return this.typeName() === typeName;
    }
  }
  export class TypeRegistry {
    private static instance: TypeRegistry;
    private readonly types: Map<string, Function>;
  
    private constructor() {
      this.types = new Map<string, Function>();
    }
  

    static getInstance(): TypeRegistry {
      if (!TypeRegistry.instance) {
        TypeRegistry.instance = new TypeRegistry();
      }
      return TypeRegistry.instance;
    }

    register(name: string, constructor: Function): void {
      this.types.set(name, constructor);
    }
  
    get(name: string): Function | undefined {
      return this.types.get(name);
    }
  
    has(name: string): boolean {
      return this.types.has(name);
    }
  }