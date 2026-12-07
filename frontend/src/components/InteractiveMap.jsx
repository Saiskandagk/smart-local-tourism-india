import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, CircleMarker, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Navigation, ExternalLink, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

// Fix default Leaflet marker icon paths for Vite bundling
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function RecenterMap({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, zoom, { duration: 0.9 });
    }
  }, [center, zoom, map]);
  return null;
}

function haversineKm(lat1, lon1, lat2, lon2) {
  const toRad = (v) => (v * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

const DEFAULT_CENTER = [22.5, 79.0];

export default function InteractiveMap({
  destinations = [],
  center = DEFAULT_CENTER,
  zoom = 5,
  height = 420,
  selectedId = null,
}) {
  const [mapCenter, setMapCenter] = useState(center);
  const [mapZoom, setMapZoom] = useState(zoom);
  const [userPos, setUserPos] = useState(null);
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState('');

  const latVal = center?.[0] ?? DEFAULT_CENTER[0];
  const lonVal = center?.[1] ?? DEFAULT_CENTER[1];

  useEffect(() => {
    setMapCenter([latVal, lonVal]);
    setMapZoom(zoom);
  }, [latVal, lonVal, zoom]);

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by your browser.');
      return;
    }
    setLocating(true);
    setGeoError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = [pos.coords.latitude, pos.coords.longitude];
        setUserPos(coords);
        setMapCenter(coords);
        setMapZoom(9);
        setLocating(false);
      },
      () => {
        setGeoError('Location permission denied or unavailable. Showing Karnataka map.');
        setLocating(false);
      },
      { timeout: 6000 }
    );
  };

  const focusDest = destinations.find((d) => d.id === selectedId) || destinations[0];

  return (
    <div className="info-panel" style={{ padding: 16 }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 10,
          marginBottom: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <MapPin size={18} color="#059669" />
          <strong>Interactive India Live Map (OpenStreetMap)</strong>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={handleLocateMe}
            disabled={locating}
          >
            <Navigation size={15} /> {locating ? 'Locating...' : 'My Live Location'}
          </button>
          {focusDest && (
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${focusDest.latitude},${focusDest.longitude}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm btn-primary"
            >
              Directions <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>

      {geoError && (
        <div style={{ fontSize: '0.82rem', color: '#b45309', marginBottom: 10 }}>
          {geoError}
        </div>
      )}

      {userPos && (
        <div
          style={{
            fontSize: '0.84rem',
            background: 'var(--green-tint)',
            color: 'var(--green-dark)',
            padding: '8px 12px',
            borderRadius: 10,
            marginBottom: 12,
            fontWeight: 600,
          }}
        >
          Your Live GPS: {userPos[0].toFixed(4)}° N, {userPos[1].toFixed(4)}° E
          {focusDest &&
            ` • Distance to ${focusDest.name}: ~${haversineKm(
              userPos[0],
              userPos[1],
              focusDest.latitude,
              focusDest.longitude
            )} km`}
        </div>
      )}

      <div style={{ height: 'clamp(280px, 50vw, ' + height + 'px)', borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border-subtle)' }}>
        <MapContainer center={mapCenter} zoom={mapZoom} scrollWheelZoom={false} touchZoom={true} style={{ height: '100%', width: '100%' }}>
          <RecenterMap center={mapCenter} zoom={mapZoom} />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {userPos && (
            <CircleMarker
              center={userPos}
              radius={10}
              pathOptions={{ color: '#0284c7', fillColor: '#38bdf8', fillOpacity: 0.9 }}
            >
              <Popup>
                <strong>You are here</strong>
              </Popup>
            </CircleMarker>
          )}

          {destinations.map((dest) => (
            <Marker key={dest.id} position={[dest.latitude, dest.longitude]}>
              <Popup>
                <div style={{ minWidth: 190 }}>
                  <strong style={{ fontSize: '0.95rem', color: '#064e3b' }}>{dest.name}</strong>
                  <div style={{ fontSize: '0.8rem', color: '#475569', margin: '4px 0' }}>
                    {dest.city}, {dest.stateName} • {dest.category}
                  </div>
                  <div style={{ fontSize: '0.78rem', marginBottom: 6 }}>
                    Timings: {dest.openingTime} – {dest.closingTime}
                  </div>
                  {userPos && (
                    <div style={{ fontSize: '0.78rem', fontWeight: 600, marginBottom: 6 }}>
                      ~{haversineKm(userPos[0], userPos[1], dest.latitude, dest.longitude)} km from you
                    </div>
                  )}
                  <Link
                    to={`/destinations/${dest.id}`}
                    style={{ color: '#0284c7', fontWeight: 700, fontSize: '0.82rem' }}
                  >
                    View Details →
                  </Link>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
