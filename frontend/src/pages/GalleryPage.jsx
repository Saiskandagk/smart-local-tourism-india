import { useEffect, useState } from 'react';
import { MapPin, X } from 'lucide-react';
import { fetchGallery, fetchStates, fetchUnionTerritories } from '../api/services';

const CATEGORIES = [
  'All',
  'Historical Monuments',
  'Beaches',
  'Mountains',
  'Waterfalls',
  'Temples',
  'Wildlife',
  'Local Culture & Festivals',
];

export default function GalleryPage() {
  const [photos, setPhotos] = useState([]);
  const [states, setStates] = useState([]);
  const [uts, setUts] = useState([]);
  const [category, setCategory] = useState('All');
  const [stateFilter, setStateFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    fetchStates().then(setStates);
    fetchUnionTerritories().then(setUts);
  }, []);

  useEffect(() => {
    fetchGallery({ category, state: stateFilter }).then(setPhotos);
  }, [category, stateFilter]);

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <h1>Incredible India Photo Gallery</h1>
          <p>
            Explore state-wise photography across historical monuments, beaches, mountains,
            waterfalls, temples, wildlife reserves, and cultural festivals.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 36 }}>
        <div className="container">
          <div className="filter-bar" style={{ flexDirection: 'column', alignItems: 'stretch', gap: 12 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <select
                className="form-control filter-select"
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                aria-label="Filter gallery by State or UT"
              >
                <option value="All">All States &amp; UTs</option>
                {states.map((s) => (
                  <option key={s.code} value={s.name}>{s.name}</option>
                ))}
                {uts.map((u) => (
                  <option key={u.code} value={u.name}>{u.name}</option>
                ))}
              </select>

              <span style={{ fontSize: '0.86rem', color: 'var(--text-light)', fontWeight: 600 }}>
                Showing {photos.length} photos
              </span>
            </div>

            <div className="pill-group">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`pill-btn ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-3">
            {photos.map((photo) => (
              <figure key={photo.id} className="card" style={{ cursor: 'pointer' }} onClick={() => setLightbox(photo)}>
                <div className="card-media" style={{ height: 240 }}>
                  <img src={photo.imageUrl} alt={photo.title} loading="lazy" />
                  <span className="card-badge">{photo.category}</span>
                </div>
                <figcaption className="card-body" style={{ padding: 16 }}>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: 4 }}>{photo.title}</h3>
                  <div className="card-meta" style={{ marginBottom: 6 }}>
                    <MapPin size={13} /> {photo.location}, {photo.stateName}
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{photo.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div className="modal-backdrop" onClick={() => setLightbox(null)}>
          <div className="modal-card" style={{ maxWidth: 820, padding: 16 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div>
                <strong>{lightbox.title}</strong>
                <span style={{ marginLeft: 10, fontSize: '0.84rem', color: 'var(--blue-primary)' }}>
                  {lightbox.location}, {lightbox.stateName} • {lightbox.category}
                </span>
              </div>
              <button type="button" onClick={() => setLightbox(null)} style={{ background: 'var(--bg-page)', border: 'none', borderRadius: 8, padding: 6, cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>
            <img src={lightbox.imageUrl} alt={lightbox.title} style={{ width: '100%', maxHeight: '68vh', objectFit: 'cover', borderRadius: 12 }} />
            <p style={{ marginTop: 10, fontSize: '0.9rem', color: 'var(--text-muted)' }}>{lightbox.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
