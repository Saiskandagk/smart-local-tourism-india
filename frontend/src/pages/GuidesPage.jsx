import { useEffect, useState } from 'react';
import { MapPin, Languages, Award, Phone, CheckCircle2, Search } from 'lucide-react';
import { fetchGuides } from '../api/services';
import BookingModal from '../components/BookingModal';

const LANGUAGES = ['All', 'Hindi', 'English', 'Kannada', 'Malayalam', 'Tamil', 'French', 'Monpa', 'Rajasthani'];

export default function GuidesPage({ showToast }) {
  const [guides, setGuides] = useState([]);
  const [language, setLanguage] = useState('All');
  const [query, setQuery] = useState('');
  const [selectedGuide, setSelectedGuide] = useState(null);

  useEffect(() => {
    fetchGuides().then(setGuides);
  }, []);

  const filtered = guides.filter((g) => {
    const matchLang = language === 'All' || g.languages.toLowerCase().includes(language.toLowerCase());
    const matchQ =
      !query.trim() ||
      g.fullName.toLowerCase().includes(query.toLowerCase()) ||
      g.location.toLowerCase().includes(query.toLowerCase()) ||
      (g.stateName || '').toLowerCase().includes(query.toLowerCase()) ||
      g.specialty.toLowerCase().includes(query.toLowerCase());
    return matchLang && matchQ;
  });

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <h1>Certified Indian Tour Guides</h1>
          <p>
            Hire licensed local historians, Himalayan mountain guides, and eco-naturalists
            across India fluent in regional and international languages.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 36 }}>
        <div className="container">
          <div className="filter-bar">
            <div className="pill-group">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  className={`pill-btn ${language === lang ? 'active' : ''}`}
                  onClick={() => setLanguage(lang)}
                >
                  {lang}
                </button>
              ))}
            </div>

            <div className="search-input-wrap filter-search">
              <Search size={17} color="#059669" />
              <input
                type="text"
                placeholder="Search guide, state, city..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="grid-3">
            {filtered.map((guide) => (
              <article key={guide.id} className="card">
                <div className="card-body">
                  <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 14 }}>
                    <img
                      src={guide.imageUrl}
                      alt={guide.fullName}
                      style={{ width: 76, height: 76, borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--green-light)' }}
                    />
                    <div>
                      <h3 style={{ fontSize: '1.12rem' }}>{guide.fullName}</h3>
                      <div className="card-meta" style={{ marginBottom: 4 }}>
                        <MapPin size={14} /> {guide.location} ({guide.stateName})
                      </div>
                      <span className="tag tag-green">
                        <CheckCircle2 size={12} /> {guide.available !== false ? 'Available' : 'Busy'} • {guide.rating} ★
                      </span>
                    </div>
                  </div>

                  <p className="card-text">{guide.bio}</p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.86rem', marginBottom: 14 }}>
                    <div>
                      <Award size={14} color="#059669" style={{ verticalAlign: 'middle', marginRight: 6 }} />
                      <strong>Experience:</strong> {guide.experienceYears} years ({guide.specialty})
                    </div>
                    <div>
                      <Languages size={14} color="#0284c7" style={{ verticalAlign: 'middle', marginRight: 6 }} />
                      <strong>Languages:</strong> {guide.languages}
                    </div>
                    <div style={{ color: 'var(--text-light)' }}>
                      <Phone size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                      {guide.phone}
                    </div>
                  </div>

                  <div className="card-footer">
                    <div className="price-tag">
                      ₹{Number(guide.pricePerDay).toLocaleString('en-IN')} <span>/ day</span>
                    </div>
                    <button type="button" className="btn btn-sm btn-primary" onClick={() => setSelectedGuide(guide)}>
                      Book Guide
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <BookingModal
        isOpen={Boolean(selectedGuide)}
        onClose={() => setSelectedGuide(null)}
        bookingType="GUIDE"
        item={selectedGuide}
        onSuccess={(b) => showToast(`Tour guide booked! Code: ${b.bookingCode}`)}
      />
    </div>
  );
}
