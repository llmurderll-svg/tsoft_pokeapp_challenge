export enum PokemonType {
  Bug = 'bug',
  Dark = 'dark',
  Dragon = 'dragon',
  Electric = 'electric',
  Fairy = 'fairy',
  Fighting = 'fighting',
  Fire = 'fire',
  Flying = 'flying',
  Ghost = 'ghost',
  Grass = 'grass',
  Ground = 'ground',
  Ice = 'ice',
  Normal = 'normal',
  Poison = 'poison',
  Psychic = 'psychic',
  Rock = 'rock',
  Steel = 'steel',
  Water = 'water',
  Unknown = 'unknown',
}

export interface PokemonSummary {
  id: number;
  name: string;
  imageUrl: string;
}

export interface PokemonAbility {
  name: string;
  isHidden: boolean;
}

export interface PokemonStat {
  name: string;
  value: number;
}

export interface PokemonDetail extends PokemonSummary {
  types: PokemonType[];
  abilities: PokemonAbility[];
  stats: PokemonStat[];
  height: number;
  weight: number;
  baseExperience: number;
}
