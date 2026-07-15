import { mapPokemonDetail, mapPokemonList } from '@/data/mappers/pokemon-mapper';
import { PokemonType } from '@/domain/pokemon/models/pokemon';

describe('pokemon mapper', () => {
  test('maps a list response into domain summaries', () => {
    const result = mapPokemonList({
      results: [{ name: 'mr-mime', url: 'https://pokeapi.co/api/v2/pokemon/122/' }],
    });

    expect(result).toEqual([
      {
        id: 122,
        name: 'Mr Mime',
        imageUrl:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/122.png',
      },
    ]);
  });

  test('maps detail data and orders types by slot', () => {
    const result = mapPokemonDetail({
      id: 25,
      name: 'pikachu',
      height: 4,
      weight: 60,
      base_experience: 112,
      types: [
        { slot: 2, type: { name: 'flying' } },
        { slot: 1, type: { name: 'electric' } },
      ],
      abilities: [
        { ability: { name: 'static' }, is_hidden: false },
        { ability: { name: 'lightning-rod' }, is_hidden: true },
      ],
      stats: [{ base_stat: 35, stat: { name: 'special-attack' } }],
      sprites: {
        front_default: 'fallback.png',
        other: { 'official-artwork': { front_default: 'official.png' } },
      },
    });

    expect(result.name).toBe('Pikachu');
    expect(result.types).toEqual([PokemonType.Electric, PokemonType.Flying]);
    expect(result.abilities).toEqual([
      { name: 'Static', isHidden: false },
      { name: 'Lightning Rod', isHidden: true },
    ]);
    expect(result.stats).toEqual([{ name: 'Special Attack', value: 35 }]);
    expect(result.imageUrl).toBe('official.png');
  });
});
