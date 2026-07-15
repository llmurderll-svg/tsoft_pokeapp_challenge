export interface CacheStorage {
  read<T>(key: string): Promise<T | null>;
  write<T>(key: string, value: T): Promise<void>;
}

export class MemoryCacheStorage implements CacheStorage {
  private readonly values = new Map<string, string>();

  public async read<T>(key: string): Promise<T | null> {
    const value = this.values.get(key);
    return value ? (JSON.parse(value) as T) : null;
  }

  public async write<T>(key: string, value: T): Promise<void> {
    this.values.set(key, JSON.stringify(value));
  }
}

export const createCacheStorage = (): CacheStorage => new MemoryCacheStorage();
