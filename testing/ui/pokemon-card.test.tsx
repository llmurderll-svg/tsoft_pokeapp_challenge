import { fireEvent, render } from '@testing-library/react-native';

import { PokemonCard } from '@/presentation/components/pokemon-card';

describe('<PokemonCard />', () => {
  test('renders the identity data and handles selection', async () => {
    const onPress = jest.fn();
    const { getByRole, getByText } = await render(
      <PokemonCard
        onPress={onPress}
        pokemon={{
          id: 25,
          name: 'Pikachu',
          imageUrl: 'https://example.com/pikachu.png',
        }}
      />,
    );

    expect(getByText('#025')).toBeTruthy();
    expect(getByText('Pikachu')).toBeTruthy();
    fireEvent.press(getByRole('button', { name: 'Ver detalles de Pikachu' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
