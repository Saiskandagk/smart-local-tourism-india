import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { fetchDestinations, fetchStates, fetchUnionTerritories } from '../api/services';
import DestinationCard from '../components/DestinationCard';

const REGIONS = ['All', 'North India', 'South India', 'East India', 'West India', 'Central India', 'North-East India'];
const CATEGORIES = [
  'All',
  'Historical Monuments',
  'Mountains',
  'Beaches',
  'Waterfalls',
  'Temples',
  'Wildlife',
  'Local Culture & Festivals',
];

export default function DestinationsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [region, setRegion] = useState(searchParams.get('region') || 'All');
  const [stateFilter, setStateFilter] = useState(searchParams.get('state') || 'All');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');

  const [destinations, setDestinations] = useState([]);
  const [states, setStates] = useState([]);
  const [uts, setUts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStates().then(setStates);
    fetchUnionTerritories().then(setUts);
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchDestinations({
      q: query.trim() || undefined,
      region: region !== 'All' ? region : undefined,
      state: stateFilter !== 'All' ? stateFilter : undefined,
      category: category !== 'All' ? category : undefined,
    }).then((data) => {
      setDestinations(data);
      setLoading(false);
    });
  }, [query, region, stateFilter, category]);

  const updateParam = (key, val, setter) => {
    setter(val);
    const next = new URLSearchParams(searchParams);
    if (!val || val === 'All') next.delete(key);
    else next.set(key, val);
    setSearchParams(next);
  };

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <h1>Explore India — All 28 States &amp; 8 Union Territories</h1>
          <p>
            Search tourist destinations by state, union territory, region, or tourism category
            with live maps, weather forecasts, and sample entry/timing guides.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 36 }}>
        <div className="container">
          {/* Region Pills */}
          <div className="filter-bar" style={{ flexDirection: 'column', alignItems: 'stretch', gap: 14 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 }}>
              <div className="pill-group">
                {REGIONS.map((reg) => (
                  <button
                    key={reg}
                    type="button"
                    className={`pill-btn ${region === reg ? 'active' : ''}`}
                    onClick={() => updateParam('region', reg, setRegion)}
                  >
                    {reg}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, width: '100%' }}>
                <select
                  className="form-control filter-select"
                  value={stateFilter}
                  onChange={(e) => updateParam('state', e.target.value, setStateFilter)}
                  aria-label="Filter by State or Union Territory"
                >
                  <option value="All">All States &amp; UTs (36)</option>
                  <optgroup label="States (28)">
                    {states.map((s) => (
                      <option key={s.code} value={s.name}>{s.name}</option>
                    ))}
                  </optgroup>
                  <optgroup label="Union Territories (8)">
                    {uts.map((u) => (
                      <option key={u.code} value={u.name}>{u.name}</option>
                    ))}
                  </optgroup>
                </select>

                <div className="search-input-wrap filter-search">
                  <Search size={17} color="#059669" />
                  <input
                    type="text"
                    placeholder="Search place, city, state..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Category Pills */}
            <div className="pill-group">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`pill-btn ${category === cat ? 'active' : ''}`}
                  onClick={() => updateParam('category', cat, setCategory)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 16, fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Showing {destinations.length} destinations across India
          </div>

          {loading ? (
            <p>Loading Indian destinations...</p>
          ) : destinations.length === 0 ? (
            <div className="info-panel" style={{ textAlign: 'center', padding: 48 }}>
              <h3>No matching destinations found</h3>
              <p style={{ color: 'var(--text-muted)', marginTop: 8 }}>
                Try resetting your region, state, or category filter.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                style={{ marginTop: 14 }}
                onClick={() => {
                  setQuery('');
                  setRegion('All');
                  setStateFilter('All');
                  setCategory('All');
                  setSearchParams({});
                }}
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid-3">
              {destinations.map((dest) => (
                <DestinationCard key={dest.id} destination={dest} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
