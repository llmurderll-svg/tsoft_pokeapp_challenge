import { PokeApiClient } from '@/data/api/poke-api-client';
import { mapPokemonDetail, mapPokemonList } from '@/data/mappers/pokemon-mapper';
import { CacheStorage } from '@/data/storage/cache-storage';
import { PokemonDetail, PokemonSummary } from '@/domain/pokemon/models/pokemon';
import { PokemonRepository } from '@/domain/pokemon/repositories/pokemon-repository';

const listCacheKey = (limit: number) => `pokemon-list-${limit}`;
const detailCacheKey = (id: number) => `pokemon-detail-${id}`;

export class PokemonRepositoryImpl implements PokemonRepository {
  public constructor(
    private readonly apiClient: PokeApiClient,
    private readonly cacheStorage: CacheStorage,
  ) {}

  public async getPokemonList(limit: number): Promise<PokemonSummary[]> {
    const cached = await this.cacheStorage.read<PokemonSummary[]>(listCacheKey(limit));

    try {
      const response = await this.apiClient.getPokemonList(limit);
      const pokemon = mapPokemonList(response);
      await this.cacheStorage.write(listCacheKey(limit), pokemon);
      return pokemon;
    } catch (error) {
      if (cached && cached.length > 0) {
        return cached;
      }
      throw error;
    }
  }

  public async getPokemonDetail(id: number): Promise<PokemonDetail> {
    const cached = await this.cacheStorage.read<PokemonDetail>(detailCacheKey(id));

    try {
      const response = await this.apiClient.getPokemonDetail(id);
      const pokemon = mapPokemonDetail(response);
      await this.cacheStorage.write(detailCacheKey(id), pokemon);
      return pokemon;
    } catch (error) {
      if (cached) {
        return cached;
      }
      throw error;
    }
  }
}
