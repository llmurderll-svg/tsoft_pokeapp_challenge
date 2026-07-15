import { PokemonDetail, PokemonSummary, PokemonType } from '@/domain/pokemon/models/pokemon';
import { PokemonDetailResponse, PokemonListResponse } from '@/data/api/poke-api-client';

const OFFICIAL_ARTWORK_URL =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork';

function getIdFromUrl(url: string): number {
  const id = Number(url.split('/').filter(Boolean).pop());
  return Number.isFinite(id) ? id : 0;
}

function formatName(name: string): string {
  return name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function mapType(type: string): PokemonType {
  const normalized = type as PokemonType;
  return Object.values(PokemonType).includes(normalized) ? normalized : PokemonType.Unknown;
}

export function mapPokemonList(response: PokemonListResponse): PokemonSummary[] {
  return response.results.map(({ name, url }) => {
    const id = getIdFromUrl(url);
    return {
      id,
      name: formatName(name),
      imageUrl: `${OFFICIAL_ARTWORK_URL}/${id}.png`,
    };
  });
}

export function mapPokemonDetail(response: PokemonDetailResponse): PokemonDetail {
  const imageUrl =
    response.sprites.other?.['official-artwork']?.front_default ?? response.sprites.front_default ?? '';

  return {
    id: response.id,
    name: formatName(response.name),
    imageUrl,
    types: response.types.sort((first, second) => first.slot - second.slot).map(({ type }) => mapType(type.name)),
    abilities: response.abilities.map(({ ability, is_hidden }) => ({
      name: formatName(ability.name),
      isHidden: is_hidden,
    })),
    stats: response.stats.map(({ base_stat, stat }) => ({
      name: formatName(stat.name),
      value: base_stat,
    })),
    height: response.height,
    weight: response.weight,
    baseExperience: response.base_experience ?? 0,
  };
}
