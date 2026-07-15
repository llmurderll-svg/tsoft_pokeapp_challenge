import { FetchPokeApiClient } from '@/data/api/poke-api-client';
import { PokemonRepositoryImpl } from '@/data/repositories/pokemon-repository-impl';
import { createCacheStorage } from '@/data/storage/cache-storage';
import { GetPokemonDetailUseCase } from '@/domain/pokemon/use-cases/get-pokemon-detail';
import { GetPokemonListUseCase } from '@/domain/pokemon/use-cases/get-pokemon-list';

const pokemonRepository = new PokemonRepositoryImpl(
  new FetchPokeApiClient(),
  createCacheStorage(),
);

export const dependencies = {
  getPokemonList: new GetPokemonListUseCase(pokemonRepository),
  getPokemonDetail: new GetPokemonDetailUseCase(pokemonRepository),
};
