import type { Station } from '../../types';

interface StationsListProps {
  stations: Station[];
  selectedStationId: number | null;
  onSelectStation: (station: Station) => void;
  loading?: boolean;
}

export function StationsList({
  stations,
  selectedStationId,
  onSelectStation,
  loading = false,
}: StationsListProps) {
  if (loading) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center py-12" aria-busy="true">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-600 dark:border-zinc-600 dark:border-t-zinc-400" />
        <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-500">Loading…</p>
      </div>
    );
  }

  if (stations.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        <p className="text-center text-sm text-zinc-500 dark:text-zinc-500">
          No stations in this city.
        </p>
      </div>
    );
  }

  return (
    <ul
      className="flex flex-1 list-none flex-col overflow-y-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      role="list"
      aria-label="Stations list"
    >
      {stations.map((station) => (
        <li key={station.id}>
          <button
            type="button"
            className={`flex w-full flex-col items-start gap-0.5 border-l-2 px-4 py-2.5 text-left transition-colors ${
              station.id === selectedStationId
                ? 'border-zinc-500 bg-zinc-200/80 text-zinc-900 dark:border-zinc-400 dark:bg-white/5 dark:text-zinc-100'
                : 'border-transparent text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:border-transparent dark:text-zinc-300 dark:hover:bg-white/[0.03] dark:hover:text-zinc-100'
            }`}
            onClick={() => onSelectStation(station)}
            aria-pressed={station.id === selectedStationId}
          >
            <span className="text-sm font-medium">{station.name}</span>
            <span className="text-xs text-zinc-500 dark:text-zinc-500">{station.city}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
