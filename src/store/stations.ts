import { create } from 'zustand';

interface StationsState {
  cityFilter: string;
  selectedStationId: number | null;
  setCityFilter: (city: string) => void;
  clearCityFilter: () => void;
  setSelectedStationId: (id: number | null) => void;
}

export const useStationsStore = create<StationsState>((set) => ({
  cityFilter: '',
  selectedStationId: null,
  setCityFilter: (city) => set({ cityFilter: city, selectedStationId: null }),
  clearCityFilter: () => set({ cityFilter: '' }),
  setSelectedStationId: (id) => set({ selectedStationId: id }),
}));
