import { useEffect, useState } from 'react';
import { Clock, Users, Check, ChevronDown, ChevronUp, Star, BedDouble, MapPin } from 'lucide-react';
import { fetchPackages } from '../api/services';
import BookingModal from '../components/BookingModal';

export default function PackagesPage({ showToast }) {
  const [packages, setPackages] = useState([]);
  const [expandedId, setExpandedId] = useState(1);
  const [selectedPkg, setSelectedPkg] = useState(null);

  useEffect(() => {
    fetchPackages().then(setPackages);
  }, []);

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <h1>All-India Travel Packages</h1>
          <p>
            Destination-wise packages across India with verified accommodation, day-by-day
            itinerary, included facilities, and instant booking confirmation.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 36 }}>
        <div className="container">
          <div className="grid-2">
            {packages.map((pkg) => {
              const isExpanded = expandedId === pkg.id;
              const days = (pkg.itinerary || '').split('||').filter(Boolean);
              return (
                <article key={pkg.id} className="card">
                  <div className="card-media" style={{ height: 240 }}>
                    <img src={pkg.imageUrl} alt={pkg.title} loading="lazy" />
                    <span className="card-badge">
                      <Clock size={12} style={{ verticalAlign: 'middle' }} /> {pkg.duration} ({pkg.daysCount || 3} Days)
                    </span>
                    <span className="card-rating-pill">
                      <Star size={13} fill="#f59e0b" color="#f59e0b" /> {pkg.rating}
                    </span>
                  </div>

                  <div className="card-body">
                    <div className="card-meta">
                      <MapPin size={14} /> {pkg.stateName} {pkg.trending ? '• Trending' : ''}
                    </div>
                    <h3 className="card-title" style={{ fontSize: '1.25rem' }}>{pkg.title}</h3>
                    <p className="card-text" style={{ marginBottom: 10 }}>
                      <strong>Highlights:</strong> {pkg.highlights}
                    </p>
                    {pkg.accommodation && (
                      <div style={{ fontSize: '0.84rem', color: 'var(--green-dark)', fontWeight: 600, marginBottom: 10 }}>
                        <BedDouble size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                        Accommodation: {pkg.accommodation}
                      </div>
                    )}

                    <div className="tag-list">
                      {pkg.includes.split(',').map((inc) => (
                        <span key={inc} className="tag">
                          <Check size={12} /> {inc.trim()}
                        </span>
                      ))}
                      <span className="tag tag-green">
                        <Users size={12} /> Max {pkg.maxGroupSize} Travelers
                      </span>
                    </div>

                    <button
                      type="button"
                      className="btn btn-sm btn-secondary"
                      style={{ alignSelf: 'flex-start', marginBottom: 12 }}
                      onClick={() => setExpandedId(isExpanded ? null : pkg.id)}
                    >
                      {isExpanded ? <>Hide Itinerary <ChevronUp size={15} /></> : <>View Day-by-Day Itinerary <ChevronDown size={15} /></>}
                    </button>

                    {isExpanded && (
                      <div style={{ background: 'var(--bg-page)', padding: 14, borderRadius: 12, border: '1px solid var(--border-subtle)', marginBottom: 14 }}>
                        <strong style={{ display: 'block', marginBottom: 8, color: 'var(--green-dark)' }}>
                          Travel Itinerary
                        </strong>
                        <ul style={{ paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
                          {days.map((day, idx) => (
                            <li key={idx} style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>{day}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="card-footer">
                      <div className="price-tag">
                        ₹{Number(pkg.pricePerPerson).toLocaleString('en-IN')} <span>/ person</span>
                      </div>
                      <button type="button" className="btn btn-primary" onClick={() => setSelectedPkg(pkg)}>
                        Book Package
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <BookingModal
        isOpen={Boolean(selectedPkg)}
        onClose={() => setSelectedPkg(null)}
        bookingType="PACKAGE"
        item={selectedPkg}
        onSuccess={(b) => showToast(`Package booked! Code: ${b.bookingCode}`)}
      />
    </div>
  );
}
