import { fireEvent, render, waitFor } from '@testing-library/react-native';

import HomeScreen from '@/app/index';
import { dependencies } from '@/di/container';

const mockRouter = { push: jest.fn() };

jest.mock('expo-router', () => ({
  useRouter: jest.fn(() => mockRouter),
}));

jest.mock('@/di/container', () => ({
  dependencies: {
    getPokemonList: { execute: jest.fn() },
    getPokemonDetail: { execute: jest.fn() },
  },
}));

describe('home screen integration', () => {
  test('loads the list, filters by name and navigates to detail', async () => {
    const execute = dependencies.getPokemonList.execute as jest.Mock;
    execute.mockResolvedValue([
      {
        id: 1,
        name: 'Bulbasaur',
        imageUrl: 'https://example.com/bulbasaur.png',
      },
      {
        id: 25,
        name: 'Pikachu',
        imageUrl: 'https://example.com/pikachu.png',
      },
    ]);

    const { findByText, getByLabelText, queryByText } = await render(<HomeScreen />);

    expect(await findByText('Bulbasaur')).toBeTruthy();
    expect(await findByText('Pikachu')).toBeTruthy();

    fireEvent.changeText(getByLabelText('Buscar Pokémon'), 'pika');
    expect(await findByText('Pikachu')).toBeTruthy();
    await waitFor(() => expect(queryByText('Bulbasaur')).toBeNull());

    fireEvent.press(getByLabelText('Ver detalles de Pikachu'));
    expect(mockRouter.push).toHaveBeenCalledWith({
      pathname: '/pokemon/[id]',
      params: { id: '25' },
    });

    await waitFor(() => expect(execute).toHaveBeenCalledWith(20));
  });

  test('renders a friendly error state when loading fails', async () => {
    const execute = dependencies.getPokemonList.execute as jest.Mock;
    execute.mockRejectedValue(new Error('No fue posible conectarse con PokéAPI.'));

    const { findByText } = await render(<HomeScreen />);

    expect(await findByText('Algo salió mal')).toBeTruthy();
    expect(await findByText('No fue posible conectarse con PokéAPI.')).toBeTruthy();
  });
});
