import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useStationsStore } from './store';
import App from './App';

vi.mock('./components/stations/StationsMap', () => ({
  StationsMap: () => <div data-testid="stations-map">Map</div>,
}));

const mockStations = [
  { id: 1, name: 'Berlin Hbf', city: 'Berlin', lat: 52.5251, lng: 13.3694 },
  { id: 2, name: 'Munich Hbf', city: 'Munich', lat: 48.1402, lng: 11.5586 },
];

function TestWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return (
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  );
}

describe('App', () => {
  beforeEach(() => {
    useStationsStore.setState({ cityFilter: '', selectedStationId: null });
    vi.stubGlobal(
      'fetch',
      vi.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockStations),
        } as Response)
      )
    );
  });

  it('fetches stations and displays them in the list', async () => {
    render(<TestWrapper />);

    await screen.findByText('Berlin Hbf');
    expect(screen.getAllByText('Berlin Hbf').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Munich Hbf').length).toBeGreaterThan(0);
  });

  it('filters stations by city when city is selected', async () => {
    render(<TestWrapper />);

    await screen.findByText('Berlin Hbf');

    const trigger = screen.getAllByRole('button', { name: /filter stations by city/i })[0];
    fireEvent.click(trigger);
    const listbox = await screen.findByRole('listbox', { name: /filter stations by city/i });
    const berlinOption = within(listbox).getByRole('button', { name: 'Berlin' });
    fireEvent.click(berlinOption);

    await waitFor(() => {
      expect(useStationsStore.getState().cityFilter).toBe('Berlin');
    });

    expect(screen.getAllByText('Berlin Hbf').length).toBeGreaterThan(0);
    expect(screen.queryByText('Munich Hbf')).not.toBeInTheDocument();
  });
});
