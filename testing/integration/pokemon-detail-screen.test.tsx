import { render } from '@testing-library/react-native';

import PokemonDetailScreen from '@/app/pokemon/[id]';
import { PokemonType } from '@/domain/pokemon/models/pokemon';
import { usePokemonDetail } from '@/presentation/hooks/use-pokemon-detail';

jest.mock('expo-router', () => ({
  Stack: { Screen: () => null },
  useLocalSearchParams: jest.fn(() => ({ id: '25' })),
  useRouter: jest.fn(() => ({ back: jest.fn() })),
}));

jest.mock('@/presentation/hooks/use-pokemon-detail', () => ({
  usePokemonDetail: jest.fn(),
}));

describe('pokemon detail screen integration', () => {
  test('composes the detail sections from the view model', async () => {
    (usePokemonDetail as jest.Mock).mockReturnValue({
      status: 'success',
      errorMessage: null,
      reload: jest.fn(),
      pokemon: {
        id: 25,
        name: 'Pikachu',
        imageUrl: 'https://example.com/pikachu.png',
        types: [PokemonType.Electric],
        abilities: [{ name: 'Static', isHidden: false }],
        stats: [
          { name: 'Hp', value: 35 },
          { name: 'Speed', value: 90 },
        ],
        height: 4,
        weight: 60,
        baseExperience: 112,
      },
    });

    const { getByText } = await render(<PokemonDetailScreen />);

    expect(getByText('Pikachu')).toBeTruthy();
    expect(getByText('Eléctrico')).toBeTruthy();
    expect(getByText('Habilidades')).toBeTruthy();
    expect(getByText('Static')).toBeTruthy();
    expect(getByText('Estadísticas base')).toBeTruthy();
    expect(getByText('Velocidad')).toBeTruthy();
    expect(getByText('6.0 kg')).toBeTruthy();
  });
});
