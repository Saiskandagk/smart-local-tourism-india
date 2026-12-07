import { useEffect, useState } from 'react';
import { MapPin, Users, BedDouble, Phone, Clock, Star, Search, Mail } from 'lucide-react';
import { fetchHomestays } from '../api/services';
import BookingModal from '../components/BookingModal';

export default function HomestaysPage({ showToast }) {
  const [homestays, setHomestays] = useState([]);
  const [query, setQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState(6000);
  const [selectedStay, setSelectedStay] = useState(null);

  useEffect(() => {
    fetchHomestays().then(setHomestays);
  }, []);

  const filtered = homestays.filter((h) => {
    const matchesQ =
      !query.trim() ||
      h.name.toLowerCase().includes(query.toLowerCase()) ||
      h.location.toLowerCase().includes(query.toLowerCase()) ||
      (h.stateName || '').toLowerCase().includes(query.toLowerCase()) ||
      h.facilities.toLowerCase().includes(query.toLowerCase());
    return matchesQ && Number(h.pricePerNight) <= maxPrice;
  });

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <h1>Verified Indian Homestays</h1>
          <p>
            Stay with local host families across Agra, Coorg, Jaipur, Munnar, Goa, and Darjeeling
            with transparent room details, check-in/out timings, and direct booking.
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
                placeholder="Search state, city, Wi-Fi, bonfire..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <label style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                Max Price: ₹{maxPrice.toLocaleString('en-IN')}/night
              </label>
              <input
                type="range"
                min={2000}
                max={6000}
                step={200}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="grid-3">
            {filtered.map((stay) => (
              <article key={stay.id} className="card">
                <div className="card-media">
                  <img src={stay.imageUrl} alt={stay.name} loading="lazy" />
                  <span className="card-badge">{stay.roomType}</span>
                  <span className="card-rating-pill">
                    <Star size={13} fill="#f59e0b" color="#f59e0b" /> {stay.rating}
                  </span>
                </div>

                <div className="card-body">
                  <div className="card-meta">
                    <MapPin size={14} /> {stay.location}
                  </div>
                  <h3 className="card-title">{stay.name}</h3>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-light)', marginBottom: 8 }}>
                    {stay.address}
                  </div>
                  <p className="card-text">{stay.description}</p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 10 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Users size={14} /> Max {stay.maxGuests} Guests
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <BedDouble size={14} /> {stay.available !== false ? `${stay.availableRooms} Rooms Available` : 'Sold Out'}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={14} /> In: {stay.checkInTime || '12:00 PM'} • Out: {stay.checkOutTime || '11:00 AM'}
                    </span>
                  </div>

                  <div className="tag-list">
                    {stay.facilities.split(',').map((fac) => (
                      <span key={fac} className="tag tag-green">{fac.trim()}</span>
                    ))}
                  </div>

                  <div style={{ fontSize: '0.78rem', color: 'var(--text-light)', marginBottom: 10, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    <span><Phone size={12} style={{ verticalAlign: 'middle' }} /> {stay.contactPhone}</span>
                    {stay.contactEmail && <span><Mail size={12} style={{ verticalAlign: 'middle' }} /> {stay.contactEmail}</span>}
                  </div>

                  <div className="card-footer">
                    <div className="price-tag">
                      ₹{Number(stay.pricePerNight).toLocaleString('en-IN')} <span>/ night</span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={() => setSelectedStay(stay)}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <BookingModal
        isOpen={Boolean(selectedStay)}
        onClose={() => setSelectedStay(null)}
        bookingType="HOMESTAY"
        item={selectedStay}
        onSuccess={(b) => showToast(`Homestay booked! Confirmation Code: ${b.bookingCode}`)}
      />
    </div>
  );
}
