import { useEffect, useState } from 'react';
import { MapPin, Clock, Ticket, Search } from 'lucide-react';
import { fetchDestinations } from '../api/services';
import InteractiveMap from '../components/InteractiveMap';
import WeatherWidget from '../components/WeatherWidget';

export default function MapWeatherPage() {
  const [destinations, setDestinations] = useState([]);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchDestinations().then((data) => {
      setDestinations(data);
      setSelected(data[0] || null);
    });
  }, []);

  const filtered = destinations.filter(
    (d) =>
      !search.trim() ||
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.city.toLowerCase().includes(search.toLowerCase()) ||
      d.stateName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <h1>Live India Map &amp; Destination Weather</h1>
          <p>
            Search weather by any Indian destination, inspect interactive OpenStreetMap pins
            across all 28 states &amp; 8 union territories, and get GPS directions.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 36 }}>
        <div className="container">
          <div className="filter-bar">
            <div className="search-input-wrap filter-search">
              <Search size={17} color="#059669" />
              <input
                type="text"
                placeholder="Search weather by destination, city, state..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              className="form-control filter-select"
              value={selected?.id || ''}
              onChange={(e) => {
                const found = destinations.find((d) => String(d.id) === e.target.value);
                if (found) setSelected(found);
              }}
            >
              {filtered.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.city}, {d.stateName})
                </option>
              ))}
            </select>
          </div>

          <div className="grid-2" style={{ alignItems: 'start' }}>
            <InteractiveMap
              destinations={filtered}
              center={selected ? [selected.latitude, selected.longitude] : [22.5, 79.0]}
              zoom={selected ? 7 : 5}
              height={490}
              selectedId={selected?.id}
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {selected && (
                <>
                  <WeatherWidget
                    lat={selected.latitude}
                    lon={selected.longitude}
                    location={`${selected.name}, ${selected.stateName}`}
                  />

                  <div className="info-panel">
                    <h3 style={{ marginBottom: 8 }}>{selected.name}</h3>
                    <div className="card-meta" style={{ marginBottom: 10 }}>
                      <MapPin size={14} /> {selected.locationAddress}
                    </div>
                    <div className="info-grid">
                      <div className="info-tile">
                        <div className="info-tile-label"><Clock size={12} /> Visiting Hours</div>
                        <div className="info-tile-value" style={{ fontSize: '0.9rem' }}>
                          {selected.openingTime} – {selected.closingTime}
                        </div>
                      </div>
                      <div className="info-tile">
                        <div className="info-tile-label"><Ticket size={12} /> Entry Info</div>
                        <div className="info-tile-value" style={{ fontSize: '0.9rem' }}>
                          {selected.adultEntryFee}
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
