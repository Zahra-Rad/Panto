import type { Station } from '../types';

const STATIONS_API_URL =
  'https://gist.githubusercontent.com/neysidev/bbd40032f0f4e167a1e6a8b3e99a490c/raw';

export async function fetchStations(): Promise<Station[]> {
  const response = await fetch(STATIONS_API_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch stations: ${response.status} ${response.statusText}`);
  }
  const data = (await response.json()) as Station[];
  if (!Array.isArray(data)) {
    throw new Error('Invalid stations data format');
  }
  return data;
}
