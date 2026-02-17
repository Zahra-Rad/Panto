import { useMemo, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { Station } from '../../types';
import 'leaflet/dist/leaflet.css';

const GERMANY_CENTER: [number, number] = [51.1657, 10.4515];
const DEFAULT_ZOOM = 6;
const CITY_ZOOM = 12;

const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const highlightedIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [35, 56],
  iconAnchor: [17, 56],
});

function centroid(stations: Station[]): [number, number] {
  if (stations.length === 0) return GERMANY_CENTER;
  const sumLat = stations.reduce((a, s) => a + s.lat, 0);
  const sumLng = stations.reduce((a, s) => a + s.lng, 0);
  return [sumLat / stations.length, sumLng / stations.length];
}

interface FlyToStationProps {
  station: Station | null;
}

function FlyToStationEffect({ station }: FlyToStationProps) {
  const map = useMap();
  useEffect(() => {
    if (station) {
      map.flyTo([station.lat, station.lng], 14, { duration: 0.5 });
    }
  }, [map, station]);
  return null;
}

interface FlyToCityCenterProps {
  stations: Station[];
  cityFilter: string;
}

function FlyToCityCenterEffect({ stations, cityFilter }: FlyToCityCenterProps) {
  const map = useMap();
  const center = useMemo(() => centroid(stations), [stations]);

  useEffect(() => {
    if (cityFilter.trim() && stations.length > 0) {
      map.flyTo(center, CITY_ZOOM, { duration: 0.6 });
    }
  }, [map, cityFilter, stations.length, center]);

  return null;
}

interface StationsMapProps {
  stations: Station[];
  selectedStationId: number | null;
  onStationSelect?: (station: Station | null) => void;
  cityFilter?: string;
}

export function StationsMap({
  stations,
  selectedStationId,
  onStationSelect,
  cityFilter = '',
}: StationsMapProps) {
  const selectedStation = useMemo(
    () => stations.find((s) => s.id === selectedStationId) ?? null,
    [stations, selectedStationId]
  );

  return (
    <div className="w-full min-h-[280px] md:min-h-[calc(100vh-154px)]">
      <MapContainer
        center={GERMANY_CENTER}
        zoom={DEFAULT_ZOOM}
        className="w-full min-h-[280px] md:min-h-[calc(100vh-154px)]"
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {cityFilter.trim() && stations.length > 0 && (
          <FlyToCityCenterEffect stations={stations} cityFilter={cityFilter} />
        )}
        {selectedStation && <FlyToStationEffect station={selectedStation} />}
        {stations.map((station) => (
          <Marker
            key={station.id}
            position={[station.lat, station.lng]}
            icon={station.id === selectedStationId ? highlightedIcon : defaultIcon}
            eventHandlers={{
              click: () => onStationSelect?.(station),
            }}
          >
            <Popup>
              <strong>{station.name}</strong>
              <br />
              {station.city}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
