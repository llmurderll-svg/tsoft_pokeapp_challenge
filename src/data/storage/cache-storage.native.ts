import { File, Paths } from 'expo-file-system';

import { CacheStorage } from '@/data/storage/cache-storage';

const cacheFile = new File(Paths.document, 'pokedex-cache.json');

export class NativeCacheStorage implements CacheStorage {
  public async read<T>(key: string): Promise<T | null> {
    if (!cacheFile.exists) {
      return null;
    }

    try {
      const cache = JSON.parse(await cacheFile.text()) as Record<string, unknown>;
      return (cache[key] as T | undefined) ?? null;
    } catch {
      return null;
    }
  }

  public async write<T>(key: string, value: T): Promise<void> {
    let cache: Record<string, unknown> = {};

    if (cacheFile.exists) {
      try {
        cache = JSON.parse(await cacheFile.text()) as Record<string, unknown>;
      } catch {
        cache = {};
      }
    }

    cache[key] = value;
    cacheFile.create({ overwrite: true });
    cacheFile.write(JSON.stringify(cache));
  }
}

export const createCacheStorage = (): CacheStorage => new NativeCacheStorage();
