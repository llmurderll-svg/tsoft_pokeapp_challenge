import { fireEvent, render } from '@testing-library/react-native';

import { StatusState } from '@/presentation/components/status-state';

describe('<StatusState />', () => {
  test('shows a loading state', async () => {
    const { getByText } = await render(<StatusState kind="loading" />);

    expect(getByText('Explorando la región...')).toBeTruthy();
    expect(getByText('Estamos preparando tu Pokédex.')).toBeTruthy();
  });

  test('shows an error message and retry action', async () => {
    const onRetry = jest.fn();
    const { getByRole, getByText } = await render(
      <StatusState kind="error" message="Sin conexión" onRetry={onRetry} />,
    );

    expect(getByText('Sin conexión')).toBeTruthy();
    fireEvent.press(getByRole('button', { name: 'Reintentar carga' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  test('shows the empty state without a retry action', async () => {
    const { getByText, queryByRole } = await render(<StatusState kind="empty" />);

    expect(getByText('No hay resultados')).toBeTruthy();
    expect(queryByRole('button')).toBeNull();
  });
});
