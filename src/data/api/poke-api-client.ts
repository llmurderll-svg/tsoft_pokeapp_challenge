import { AppError } from '@/core/errors/app-error';

export interface PokemonListResponse {
  results: {
    name: string;
    url: string;
  }[];
}

export interface PokemonDetailResponse {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number | null;
  types: {
    slot: number;
    type: { name: string };
  }[];
  abilities: {
    is_hidden: boolean;
    ability: { name: string };
  }[];
  stats: {
    base_stat: number;
    stat: { name: string };
  }[];
  sprites: {
    other?: {
      'official-artwork'?: {
        front_default: string | null;
      };
    };
    front_default: string | null;
  };
}

export interface PokeApiClient {
  getPokemonList(limit: number): Promise<PokemonListResponse>;
  getPokemonDetail(id: number): Promise<PokemonDetailResponse>;
}

const API_URL = 'https://pokeapi.co/api/v2';

async function request<T>(url: string): Promise<T> {
  let response: Response;

  try {
    response = await fetch(url);
  } catch (error) {
    throw new AppError('No fue posible conectarse con PokéAPI.', error);
  }

  if (!response.ok) {
    throw new AppError(`PokéAPI respondió con el código ${response.status}.`);
  }

  try {
    return (await response.json()) as T;
  } catch (error) {
    throw new AppError('La respuesta de PokéAPI no tiene un formato válido.', error);
  }
}

export class FetchPokeApiClient implements PokeApiClient {
  public getPokemonList(limit: number): Promise<PokemonListResponse> {
    return request<PokemonListResponse>(`${API_URL}/pokemon?limit=${limit}&offset=0`);
  }

  public getPokemonDetail(id: number): Promise<PokemonDetailResponse> {
    return request<PokemonDetailResponse>(`${API_URL}/pokemon/${id}`);
  }
}
