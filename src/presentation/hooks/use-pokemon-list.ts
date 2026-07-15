import { useCallback, useEffect, useRef, useState } from 'react';

import { dependencies } from '@/di/container';
import { PokemonSummary } from '@/domain/pokemon/models/pokemon';

export type ListStatus = 'loading' | 'success' | 'error';

export interface PokemonListViewModel {
  pokemon: PokemonSummary[];
  status: ListStatus;
  isRefreshing: boolean;
  errorMessage: string | null;
  reload: () => Promise<void>;
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Ocurrió un error inesperado.';
}

export function usePokemonList(): PokemonListViewModel {
  const [pokemon, setPokemon] = useState<PokemonSummary[]>([]);
  const [status, setStatus] = useState<ListStatus>('loading');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const hasLoadedData = useRef(false);

  const reload = useCallback(async () => {
    if (hasLoadedData.current) {
      setIsRefreshing(true);
    } else {
      setStatus('loading');
    }
    setErrorMessage(null);

    try {
      const result = await dependencies.getPokemonList.execute(20);
      setPokemon(result);
      hasLoadedData.current = result.length > 0;
      setStatus('success');
    } catch (error) {
      setStatus('error');
      setErrorMessage(getErrorMessage(error));
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => void reload(), 0);
    return () => clearTimeout(timeoutId);
  }, [reload]);

  return { pokemon, status, isRefreshing, errorMessage, reload };
}
