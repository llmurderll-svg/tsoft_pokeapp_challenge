import { useCallback, useEffect, useState } from 'react';

import { dependencies } from '@/di/container';
import { PokemonDetail } from '@/domain/pokemon/models/pokemon';

export type DetailStatus = 'loading' | 'success' | 'error';

export interface PokemonDetailViewModel {
  pokemon: PokemonDetail | null;
  status: DetailStatus;
  errorMessage: string | null;
  reload: () => Promise<void>;
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Ocurrió un error inesperado.';
}

export function usePokemonDetail(id: number): PokemonDetailViewModel {
  const [pokemon, setPokemon] = useState<PokemonDetail | null>(null);
  const [status, setStatus] = useState<DetailStatus>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setStatus('loading');
    setErrorMessage(null);

    try {
      const result = await dependencies.getPokemonDetail.execute(id);
      setPokemon(result);
      setStatus('success');
    } catch (error) {
      setStatus('error');
      setErrorMessage(getErrorMessage(error));
    }
  }, [id]);

  useEffect(() => {
    const timeoutId = setTimeout(() => void reload(), 0);
    return () => clearTimeout(timeoutId);
  }, [reload]);

  return { pokemon, status, errorMessage, reload };
}
