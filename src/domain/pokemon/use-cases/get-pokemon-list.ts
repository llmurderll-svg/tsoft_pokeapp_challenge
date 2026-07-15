import { PokemonRepository } from '@/domain/pokemon/repositories/pokemon-repository';
import { PokemonSummary } from '@/domain/pokemon/models/pokemon';

export class GetPokemonListUseCase {
  public constructor(private readonly repository: PokemonRepository) {}

  public execute(limit: number): Promise<PokemonSummary[]> {
    return this.repository.getPokemonList(limit);
  }
}
