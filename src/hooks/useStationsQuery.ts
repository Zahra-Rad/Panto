import { useQuery } from '@tanstack/react-query';
import { fetchStations } from '../api';

export function useStationsQuery() {
  return useQuery({
    queryKey: ['stations'],
    queryFn: fetchStations,
  });
}
