import { useMemo } from 'react';
import type { Station } from '../types';

export function useFilteredStations(stations: Station[], cityFilter: string): Station[] {
  return useMemo(() => {
    if (!cityFilter.trim()) return stations;
    return stations.filter(
      (s) => s.city.toLowerCase() === cityFilter.trim().toLowerCase()
    );
  }, [stations, cityFilter]);
}
