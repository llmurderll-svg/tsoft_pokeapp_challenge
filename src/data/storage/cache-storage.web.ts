import { CacheStorage } from '@/data/storage/cache-storage';

export class WebCacheStorage implements CacheStorage {
  public async read<T>(key: string): Promise<T | null> {
    if (typeof localStorage === 'undefined') {
      return null;
    }

    try {
      const value = localStorage.getItem(key);
      return value ? (JSON.parse(value) as T) : null;
    } catch {
      return null;
    }
  }

  public async write<T>(key: string, value: T): Promise<void> {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(value));
    }
  }
}

export const createCacheStorage = (): CacheStorage => new WebCacheStorage();
