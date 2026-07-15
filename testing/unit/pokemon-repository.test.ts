import { PokemonDetailResponse, PokemonListResponse, PokeApiClient } from '@/data/api/poke-api-client';
import { PokemonRepositoryImpl } from '@/data/repositories/pokemon-repository-impl';
import { CacheStorage } from '@/data/storage/cache-storage';

class FakeCacheStorage implements CacheStorage {
  private readonly data = new Map<string, unknown>();

  public async read<T>(key: string): Promise<T | null> {
    return (this.data.get(key) as T | undefined) ?? null;
  }

  public async write<T>(key: string, value: T): Promise<void> {
    this.data.set(key, value);
  }
}

const listResponse: PokemonListResponse = {
  results: [{ name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon/1/' }],
};

const detailResponse: PokemonDetailResponse = {
  id: 1,
  name: 'bulbasaur',
  height: 7,
  weight: 69,
  base_experience: 64,
  types: [{ slot: 1, type: { name: 'grass' } }],
  abilities: [{ ability: { name: 'overgrow' }, is_hidden: false }],
  stats: [],
  sprites: { front_default: 'bulbasaur.png' },
};

describe('PokemonRepositoryImpl', () => {
  test('fetches and caches list data', async () => {
    const apiClient: PokeApiClient = {
      getPokemonList: jest.fn().mockResolvedValue(listResponse),
      getPokemonDetail: jest.fn(),
    };
    const cache = new FakeCacheStorage();
    const repository = new PokemonRepositoryImpl(apiClient, cache);

    const result = await repository.getPokemonList(20);

    expect(result[0].name).toBe('Bulbasaur');
    expect(apiClient.getPokemonList).toHaveBeenCalledWith(20);
    expect(await cache.read('pokemon-list-20')).toEqual(result);
  });

  test('returns cached detail when the API is unavailable', async () => {
    const apiClient: PokeApiClient = {
      getPokemonList: jest.fn(),
      getPokemonDetail: jest.fn().mockRejectedValue(new Error('offline')),
    };
    const cache = new FakeCacheStorage();
    const repository = new PokemonRepositoryImpl(apiClient, cache);
    const cachedDetail = {
      id: 1,
      name: 'Bulbasaur',
      imageUrl: 'bulbasaur.png',
      types: [],
      abilities: [],
      stats: [],
      height: 7,
      weight: 69,
      baseExperience: 64,
    };
    await cache.write('pokemon-detail-1', cachedDetail);

    await expect(repository.getPokemonDetail(1)).resolves.toEqual(cachedDetail);
  });

  test('propagates the API error when there is no cached list', async () => {
    const apiClient: PokeApiClient = {
      getPokemonList: jest.fn().mockRejectedValue(new Error('offline')),
      getPokemonDetail: jest.fn(),
    };
    const repository = new PokemonRepositoryImpl(apiClient, new FakeCacheStorage());

    await expect(repository.getPokemonList(20)).rejects.toThrow('offline');
  });
});
