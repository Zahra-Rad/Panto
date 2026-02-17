import { useMemo, useState, useRef, useEffect } from 'react';
import type { Station } from '../../types';
import { ClearIcon, ChevronDownIcon } from '../ui';

interface CityFilterProps {
  stations: Station[];
  value: string;
  onChange: (city: string) => void;
}

export function CityFilter({ stations, value, onChange }: CityFilterProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const cities = useMemo(() => {
    const set = new Set(stations.map((s) => s.city));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [stations]);

  const hasSelection = value.trim() !== '';

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const displayLabel = value.trim() || 'All cities';

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
        City
      </span>
      <div className="relative inline-block" ref={ref}>
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            id="city-filter-input"
            aria-label="Filter stations by city"
            aria-expanded={open}
            aria-haspopup="listbox"
            className="min-w-[160px] rounded-full border border-zinc-300 bg-zinc-100 py-2 pl-4 pr-9 text-left text-sm text-zinc-900 outline-none transition-colors hover:bg-zinc-200 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-300 dark:min-w-[180px] dark:border-white/10 dark:bg-white/5 dark:text-zinc-100 dark:hover:bg-white/[0.07] dark:focus:border-white/20 dark:focus:ring-white/10"
            onClick={() => setOpen((v) => !v)}
          >
            {displayLabel}
          </button>
          <span className="-ml-8 flex items-center pr-3 text-zinc-500 dark:text-zinc-500">
            {hasSelection ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange('');
                  setOpen(false);
                }}
                className="rounded-full p-1 text-zinc-500 transition-colors hover:bg-zinc-200 hover:text-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-400/50 dark:hover:bg-white/10 dark:hover:text-zinc-300 dark:focus:ring-white/20"
                aria-label="Clear city filter"
              >
                <ClearIcon className="h-3.5 w-3.5" />
              </button>
            ) : (
              <ChevronDownIcon className="h-3.5 w-3.5 pointer-events-none" />
            )}
          </span>
        </div>
        {open && (
          <ul
            role="listbox"
            aria-label="Filter stations by city"
            className="absolute left-0 top-full z-50 mt-1 max-h-[min(60vh,320px)] min-w-[160px] overflow-y-auto rounded-xl border border-zinc-200 bg-white py-1 shadow-lg [scrollbar-width:none] [&::-webkit-scrollbar]:hidden dark:min-w-[180px] dark:border-white/10 dark:bg-zinc-900"
          >
            <li role="option" aria-selected={value === ''}>
              <button
                type="button"
                className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
                  value === ''
                    ? 'bg-zinc-100 text-zinc-900 dark:bg-white/10 dark:text-zinc-100'
                    : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/5 dark:hover:text-zinc-100'
                }`}
                onClick={() => {
                  onChange('');
                  setOpen(false);
                }}
              >
                All cities
              </button>
            </li>
            {cities.map((city) => (
              <li key={city} role="option" aria-selected={value === city}>
                <button
                  type="button"
                  className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
                    value === city
                      ? 'bg-zinc-100 text-zinc-900 dark:bg-white/10 dark:text-zinc-100'
                      : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/5 dark:hover:text-zinc-100'
                  }`}
                  onClick={() => {
                    onChange(city);
                    setOpen(false);
                  }}
                >
                  {city}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
