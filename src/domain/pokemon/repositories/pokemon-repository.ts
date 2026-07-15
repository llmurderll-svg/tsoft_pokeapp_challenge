import { PokemonDetail, PokemonSummary } from '@/domain/pokemon/models/pokemon';

export interface PokemonRepository {
  getPokemonList(limit: number): Promise<PokemonSummary[]>;
  getPokemonDetail(id: number): Promise<PokemonDetail>;
}
