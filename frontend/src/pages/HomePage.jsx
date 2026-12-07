import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  MapPin,
  Home,
  Users,
  Briefcase,
  Utensils,
  Camera,
  CloudSun,
  ArrowRight,
  Star,
  Sparkles,
  CheckCircle2,
  Compass,
} from 'lucide-react';
import {
  fetchDestinations,
  fetchStates,
  fetchUnionTerritories,
  fetchHomestays,
  fetchGuides,
  fetchPackages,
  fetchRestaurants,
  fetchReviews,
} from '../api/services';
import DestinationCard from '../components/DestinationCard';
import InteractiveMap from '../components/InteractiveMap';
import WeatherWidget from '../components/WeatherWidget';
import StarRating from '../components/StarRating';
import BookingModal from '../components/BookingModal';

export default function HomePage({ showToast }) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState('All');

  const [destinations, setDestinations] = useState([]);
  const [states, setStates] = useState([]);
  const [uts, setUts] = useState([]);
  const [homestays, setHomestays] = useState([]);
  const [guides, setGuides] = useState([]);
  const [packages, setPackages] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [selectedWeatherDest, setSelectedWeatherDest] = useState(null);
  const [bookingModal, setBookingModal] = useState({ open: false, type: 'HOMESTAY', item: null });

  useEffect(() => {
    Promise.all([
      fetchDestinations(),
      fetchStates(),
      fetchUnionTerritories(),
      fetchHomestays(),
      fetchGuides(),
      fetchPackages(),
      fetchRestaurants(),
      fetchReviews(),
    ]).then(([dests, st, utList, stays, gds, pkgs, rests, revs]) => {
      setDestinations(dests);
      setStates(st);
      setUts(utList);
      setSelectedWeatherDest(dests[0] || null);
      setHomestays(stays.slice(0, 3));
      setGuides(gds.slice(0, 3));
      setPackages(pkgs.filter((p) => p.trending).slice(0, 3));
      setRestaurants(rests.slice(0, 4));
      setReviews(revs.slice(0, 3));
    });
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (selectedState !== 'All') params.set('state', selectedState);
    navigate(`/destinations?${params.toString()}`);
  };

  const quickServices = [
    { to: '/destinations', icon: MapPin, title: 'Tourist Places', desc: '28 States & 8 UTs' },
    { to: '/homestays', icon: Home, title: 'Local Homestays', desc: 'Verified family stays' },
    { to: '/guides', icon: Users, title: 'Tour Guides', desc: 'Multilingual experts' },
    { to: '/packages', icon: Briefcase, title: 'Travel Packages', desc: 'Trending India tours' },
    { to: '/food', icon: Utensils, title: 'Local Food', desc: 'Iconic Indian dishes' },
    { to: '/gallery', icon: Camera, title: 'Photo Gallery', desc: 'State & category views' },
  ];

  const popularDestinations = destinations.filter((d) => d.isPopular).slice(0, 6);
  const allRegions = ['North India', 'South India', 'East India', 'West India', 'Central India', 'North-East India'];

  return (
    <div>
      {/* 1. Hero Section */}
      <section
        className="hero"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={15} /> Smart Local Tourism Business Portal • Incredible India
            </div>
            <h1>EXPLORE INDIA – DISCOVER BEAUTIFUL DESTINATIONS</h1>
            <p>
              Discover incredible places, experience local culture, explore hidden destinations and
              support local tourism businesses.
            </p>

            {/* Search Bar (Destination + State/UT Wise) */}
            <form className="hero-search-box" onSubmit={handleSearch}>
              <div className="search-input-wrap">
                <Search size={18} color="#059669" />
                <input
                  type="text"
                  placeholder="Search Taj Mahal, Jaipur, Munnar, Goa, Tawang, Ladakh..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="search-input-wrap">
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  aria-label="Filter by State or Union Territory"
                >
                  <option value="All">All 28 States &amp; 8 UTs</option>
                  <optgroup label="States (28)">
                    {states.map((s) => (
                      <option key={s.code} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Union Territories (8)">
                    {uts.map((u) => (
                      <option key={u.code} value={u.name}>
                        {u.name}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>
              <button type="submit" className="btn btn-primary">
                Search India
              </button>
            </form>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link to="/destinations" className="btn btn-primary">
                <Compass size={17} /> Explore India
              </Link>
              <Link to="/map-weather" className="btn btn-outline-white">
                <CloudSun size={17} /> Live India Map &amp; Weather
              </Link>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <strong>28 States + 8 UTs</strong>
                <span>Complete India Coverage</span>
              </div>
              <div className="hero-stat">
                <strong>{destinations.length}+ Places</strong>
                <span>Verified Landmarks</span>
              </div>
              <div className="hero-stat">
                <strong>6+ Regions</strong>
                <span>North to North-East</span>
              </div>
              <div className="hero-stat">
                <strong>100% Live</strong>
                <span>OSM Map &amp; Weather</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Services Strip */}
      <section style={{ marginTop: -36, position: 'relative', zIndex: 10, paddingBottom: 24 }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
              gap: 14,
            }}
          >
            {quickServices.map((svc) => {
              const Icon = svc.icon;
              return (
                <Link
                  key={svc.to}
                  to={svc.to}
                  className="card"
                  style={{
                    padding: '18px 16px',
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: 'var(--gradient-soft)',
                      color: 'var(--green-dark)',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={20} />
                  </span>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.94rem' }}>{svc.title}</strong>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-light)' }}>{svc.desc}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Region Explorer Bar */}
      <section style={{ paddingTop: 18 }}>
        <div className="container">
          <div className="info-panel" style={{ padding: 20 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <div>
                <strong style={{ fontSize: '1rem', color: 'var(--green-dark)' }}>
                  Browse India by Region:
                </strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginLeft: 8 }}>
                  Select any zone to explore states &amp; union territories
                </span>
              </div>
              <div className="pill-group">
                {allRegions.map((reg) => (
                  <Link
                    key={reg}
                    to={`/destinations?region=${encodeURIComponent(reg)}`}
                    className="pill-btn"
                  >
                    {reg}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Popular Destinations Across India */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Popular Destinations</span>
              <h2 className="section-title">Iconic Places Across India</h2>
              <p className="section-subtitle">
                Explore heritage monuments, Himalayan peaks, beaches, temples, and wildlife
                with sample entry fees, timings, live map coordinates, and traveler reviews.
              </p>
            </div>
            <Link to="/destinations" className="btn btn-secondary">
              Explore All {destinations.length}+ Places <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3">
            {popularDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Live Interactive India Map & Real-Time Weather */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Smart Travel Intelligence</span>
              <h2 className="section-title">Live India Map &amp; Real-Time Weather</h2>
              <p className="section-subtitle">
                Inspect tourist pins across all 28 states &amp; 8 union territories, locate yourself
                via GPS, and check live temperature, humidity, wind, and 5-day forecasts.
              </p>
            </div>
            <Link to="/map-weather" className="btn btn-primary">
              Full Map &amp; Forecast <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-2" style={{ alignItems: 'start' }}>
            <InteractiveMap destinations={destinations.slice(0, 28)} height={400} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="info-panel" style={{ padding: 16 }}>
                <label className="form-label" style={{ marginBottom: 8 }}>
                  Search / Select Indian Destination for Live Weather
                </label>
                <select
                  className="form-control"
                  value={selectedWeatherDest?.id || ''}
                  onChange={(e) => {
                    const found = destinations.find((d) => String(d.id) === e.target.value);
                    setSelectedWeatherDest(found || null);
                  }}
                >
                  {destinations.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} — {d.city}, {d.stateName}
                    </option>
                  ))}
                </select>
              </div>

              {selectedWeatherDest && (
                <WeatherWidget
                  lat={selectedWeatherDest.latitude}
                  lon={selectedWeatherDest.longitude}
                  location={`${selectedWeatherDest.name}, ${selectedWeatherDest.stateName}`}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Trending Travel Packages */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Trending Packages</span>
              <h2 className="section-title">Curated All-India Travel Packages</h2>
              <p className="section-subtitle">
                Multi-day itineraries across Golden Triangle, Karnataka, Kerala, Goa, Himalayas, and Central India.
              </p>
            </div>
            <Link to="/packages" className="btn btn-secondary">
              All Packages <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3">
            {packages.map((pkg) => (
              <article key={pkg.id} className="card">
                <div className="card-media">
                  <img src={pkg.imageUrl} alt={pkg.title} loading="lazy" />
                  <span className="card-badge">{pkg.duration}</span>
                  <span className="card-rating-pill">
                    <Star size={13} fill="#f59e0b" color="#f59e0b" /> {pkg.rating}
                  </span>
                </div>
                <div className="card-body">
                  <div className="card-meta">
                    <MapPin size={14} /> {pkg.stateName}
                  </div>
                  <h3 className="card-title">{pkg.title}</h3>
                  <p className="card-text">{pkg.highlights}</p>
                  <div className="card-footer">
                    <div className="price-tag">
                      ₹{Number(pkg.pricePerPerson).toLocaleString('en-IN')} <span>/ person</span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={() => setBookingModal({ open: true, type: 'PACKAGE', item: pkg })}
                    >
                      Book Tour
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Homestays & Local Tour Guides */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Local Hospitality</span>
              <h2 className="section-title">Featured Homestays &amp; Local Guides</h2>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <Link to="/homestays" className="btn btn-secondary">All Homestays</Link>
              <Link to="/guides" className="btn btn-primary">All Tour Guides</Link>
            </div>
          </div>

          <div className="grid-3" style={{ marginBottom: 28 }}>
            {homestays.map((stay) => (
              <article key={stay.id} className="card">
                <div className="card-media">
                  <img src={stay.imageUrl} alt={stay.name} loading="lazy" />
                  <span className="card-badge">{stay.roomType}</span>
                </div>
                <div className="card-body">
                  <div className="card-meta">
                    <MapPin size={14} /> {stay.location}
                  </div>
                  <h3 className="card-title">{stay.name}</h3>
                  <p className="card-text">{stay.description}</p>
                  <div className="card-footer">
                    <div className="price-tag">
                      ₹{Number(stay.pricePerNight).toLocaleString('en-IN')} <span>/ night</span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={() => setBookingModal({ open: true, type: 'HOMESTAY', item: stay })}
                    >
                      Book Stay
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="grid-3">
            {guides.map((guide) => (
              <article key={guide.id} className="card" style={{ padding: 20 }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 12 }}>
                  <img
                    src={guide.imageUrl}
                    alt={guide.fullName}
                    style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <h3 style={{ fontSize: '1.05rem' }}>{guide.fullName}</h3>
                    <div style={{ fontSize: '0.82rem', color: 'var(--blue-primary)', fontWeight: 600 }}>
                      {guide.location} ({guide.stateName})
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
                      <CheckCircle2 size={14} color="#059669" />
                      <span style={{ fontSize: '0.78rem', color: 'var(--green-dark)', fontWeight: 600 }}>
                        {guide.experienceYears} yrs exp • {guide.rating} ★
                      </span>
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: 10 }}>
                  <strong>Languages:</strong> {guide.languages}
                </p>
                <div className="card-footer">
                  <div className="price-tag">
                    ₹{Number(guide.pricePerDay).toLocaleString('en-IN')} <span>/ day</span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    onClick={() => setBookingModal({ open: true, type: 'GUIDE', item: guide })}
                  >
                    Hire Guide
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Local Food Discovery & Customer Reviews */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: 32 }}>
            <div>
              <div className="section-header" style={{ marginBottom: 20 }}>
                <div>
                  <span className="section-eyebrow">Local Food Discovery</span>
                  <h2 className="section-title" style={{ fontSize: '1.6rem' }}>
                    Famous Indian Flavours
                  </h2>
                </div>
                <Link to="/food" className="btn btn-sm btn-secondary">
                  All 10+ Dishes
                </Link>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {restaurants.map((rest) => (
                  <div key={rest.id} className="card food-mini-card">
                    <img
                      src={rest.imageUrl}
                      alt={rest.name}
                      className="food-mini-thumb"
                    />
                    <div style={{ flex: 1 }}>
                      <strong style={{ fontSize: '0.98rem' }}>{rest.name}</strong>
                      <div style={{ fontSize: '0.79rem', color: 'var(--blue-primary)', fontWeight: 600 }}>
                        {rest.location} • {rest.cuisineType}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 3 }}>
                        Famous: {rest.famousDishes}
                      </div>
                      <div style={{ fontSize: '0.77rem', color: 'var(--green-dark)', fontWeight: 700, marginTop: 3 }}>
                        {rest.priceRange} • {rest.openingHours}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="section-header" style={{ marginBottom: 20 }}>
                <div>
                  <span className="section-eyebrow">Customer Reviews</span>
                  <h2 className="section-title" style={{ fontSize: '1.6rem' }}>
                    Verified Traveler Feedback
                  </h2>
                </div>
                <Link to="/destinations" className="btn btn-sm btn-secondary">
                  Write a Review
                </Link>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {reviews.map((rev) => (
                  <div key={rev.id} className="info-panel" style={{ padding: 18 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <strong>{rev.title}</strong>
                      <StarRating rating={rev.rating} size={15} />
                    </div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: 8 }}>
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-light)', fontWeight: 600 }}>
                      — {rev.reviewerName} • Visited {rev.visitDate}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <BookingModal
        isOpen={bookingModal.open}
        onClose={() => setBookingModal({ ...bookingModal, open: false })}
        bookingType={bookingModal.type}
        item={bookingModal.item}
        onSuccess={(b) => showToast(`Booking ${b.bookingCode} confirmed for ${b.itemName}!`)}
      />
    </div>
  );
}
