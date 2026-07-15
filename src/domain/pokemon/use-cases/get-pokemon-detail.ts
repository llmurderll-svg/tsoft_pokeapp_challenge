import { PokemonDetail } from '@/domain/pokemon/models/pokemon';
import { PokemonRepository } from '@/domain/pokemon/repositories/pokemon-repository';

export class GetPokemonDetailUseCase {
  public constructor(private readonly repository: PokemonRepository) {}

  public execute(id: number): Promise<PokemonDetail> {
    return this.repository.getPokemonDetail(id);
  }
}
