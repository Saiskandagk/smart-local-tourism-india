import { useEffect, useState } from 'react';
import { MapPin, Clock, Utensils, Search, Star } from 'lucide-react';
import { fetchRestaurants } from '../api/services';

export default function FoodPage() {
  const [restaurants, setRestaurants] = useState([]);
  const [vegOnly, setVegOnly] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetchRestaurants().then(setRestaurants);
  }, []);

  const filtered = restaurants.filter((r) => {
    if (vegOnly && !r.vegOnly) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      r.name.toLowerCase().includes(q) ||
      r.location.toLowerCase().includes(q) ||
      (r.stateName || '').toLowerCase().includes(q) ||
      r.famousDishes.toLowerCase().includes(q) ||
      r.cuisineType.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <h1>Indian Local Food Discovery</h1>
          <p>
            Discover iconic regional dishes across India — South Indian Dosa &amp; Idli,
            Hyderabadi Biryani, Gujarati Dhokla, Rajasthani Dal Baati Churma, Punjabi Chole Bhature,
            Mumbai Vada Pav, Bihari Litti Chokha, North-East Momos, and Goa/Kerala Fish Curry.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 36 }}>
        <div className="container">
          <div className="filter-bar">
            <div className="pill-group">
              <button
                type="button"
                className={`pill-btn ${!vegOnly ? 'active' : ''}`}
                onClick={() => setVegOnly(false)}
              >
                All Regional Kitchens
              </button>
              <button
                type="button"
                className={`pill-btn ${vegOnly ? 'active' : ''}`}
                onClick={() => setVegOnly(true)}
              >
                Pure Vegetarian Only
              </button>
            </div>

            <div className="search-input-wrap filter-search">
              <Search size={17} color="#059669" />
              <input
                type="text"
                placeholder="Search Dosa, Biryani, Dhokla, Momos..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="grid-3">
            {filtered.map((rest) => (
              <article key={rest.id} className="card">
                <div className="card-media">
                  <img src={rest.imageUrl} alt={rest.name} loading="lazy" />
                  <span className="card-badge">{rest.vegOnly ? 'Pure Veg' : 'Veg & Non-Veg'}</span>
                  <span className="card-rating-pill">
                    <Star size={13} fill="#f59e0b" color="#f59e0b" /> {rest.rating}
                  </span>
                </div>

                <div className="card-body">
                  <div className="card-meta">
                    <MapPin size={14} /> {rest.location}
                  </div>
                  <h3 className="card-title">{rest.name}</h3>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--green-dark)', marginBottom: 8 }}>
                    {rest.cuisineType} ({rest.stateName})
                  </div>
                  <p className="card-text">{rest.description}</p>

                  <div style={{ background: 'var(--bg-page)', padding: 12, borderRadius: 12, marginBottom: 12, fontSize: '0.84rem' }}>
                    <div style={{ marginBottom: 6 }}>
                      <Utensils size={13} color="#059669" style={{ verticalAlign: 'middle', marginRight: 6 }} />
                      <strong>Famous Dishes:</strong> {rest.famousDishes}
                    </div>
                    <div>
                      <Clock size={13} color="#0284c7" style={{ verticalAlign: 'middle', marginRight: 6 }} />
                      <strong>Timings:</strong> {rest.openingHours}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-light)', marginTop: 4 }}>
                      Weekly Off: {rest.weeklyOff}
                    </div>
                  </div>

                  <div className="card-footer">
                    <div className="price-tag">
                      ₹{rest.avgPriceForTwo} <span>for two</span>
                    </div>
                    <span className="tag">{rest.priceRange}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
