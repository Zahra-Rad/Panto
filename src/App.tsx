import { useCallback } from "react";
import { useStationsStore } from "./store";
import { useStationsQuery, useFilteredStations } from "./hooks";
import { CityFilter, StationsList, StationsMap } from "./components";
import { ThemeToggle } from "./components/ui";
import type { Station } from "./types";

const APP_LAYOUT_CLASS =
  "flex min-h-screen flex-col bg-zinc-50 text-zinc-900 dark:bg-[#0c0f14] dark:text-zinc-100";
const HEADER_CLASS =
  "border-b border-zinc-200 px-4 py-4 dark:border-white/5 sm:px-6";

function App() {
  const cityFilter = useStationsStore((s) => s.cityFilter);
  const setCityFilter = useStationsStore((s) => s.setCityFilter);
  const selectedStationId = useStationsStore((s) => s.selectedStationId);
  const setSelectedStationId = useStationsStore((s) => s.setSelectedStationId);

  const {
    data: allStations = [],
    isLoading,
    error,
    refetch,
  } = useStationsQuery();
  const filteredStations = useFilteredStations(allStations, cityFilter);

  const handleSelectStation = useCallback((station: Station) => {
    setSelectedStationId(station.id);
  }, [setSelectedStationId]);

  const handleStationSelectFromMap = useCallback((station: Station | null) => {
    setSelectedStationId(station?.id ?? null);
  }, [setSelectedStationId]);

  if (error) {
    return (
      <div className={APP_LAYOUT_CLASS} data-testid="app">
        <header className={HEADER_CLASS}>
          <h1 className="text-lg font-medium tracking-tight">PANTOhealth</h1>
        </header>
        <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 py-16">
          <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
            {error instanceof Error ? error.message : String(error)}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="rounded-full bg-zinc-200 px-5 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-300 dark:bg-white/10 dark:text-zinc-100 dark:hover:bg-white/15"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={APP_LAYOUT_CLASS} data-testid="app">
      <header className={`flex shrink-0 items-center justify-between ${HEADER_CLASS}`}>
        <div>
          <h1 className="text-lg font-medium tracking-tight">PANTOhealth</h1>
          <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-500">
            Train stations · Germany
          </p>
        </div>
        <ThemeToggle />
      </header>

      <div className={`shrink-0 ${HEADER_CLASS}`}>
        <CityFilter
          stations={allStations}
          value={cityFilter}
          onChange={setCityFilter}
        />
      </div>

      <div className="flex flex-1 flex-col md:flex-row">
        <aside className="flex flex-1 flex-col overflow-hidden border-b border-zinc-200 bg-white dark:border-white/5 dark:bg-black/20 md:w-72 md:flex-none md:border-b-0 md:border-r min-h-[calc(100vh-434px)] max-h-[calc(100vh-434px)] md:max-h-[calc(100vh-154px)]">
          <StationsList
            stations={filteredStations}
            selectedStationId={selectedStationId}
            onSelectStation={handleSelectStation}
            loading={isLoading}
          />
        </aside>
        <main className="relative min-w-0 min-h-[280px] md:min-h-[calc(100vh-154px)] flex-1">
          <StationsMap
            stations={filteredStations}
            selectedStationId={selectedStationId}
            onStationSelect={handleStationSelectFromMap}
            cityFilter={cityFilter}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
