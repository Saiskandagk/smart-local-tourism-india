import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Clock, Ticket, Star, ArrowRight, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function DestinationCard({ destination }) {
  const { user, favoriteIds, toggleFavorite } = useAuth();
  const navigate = useNavigate();
  const isFav = favoriteIds.includes(destination.id);

  const handleFav = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate('/login');
      return;
    }
    await toggleFavorite(destination.id);
  };

  return (
    <article className="card">
      <div className="card-media">
        <img src={destination.imageUrl} alt={destination.name} loading="lazy" />
        <span className="card-badge">{destination.category}</span>
        <button
          type="button"
          onClick={handleFav}
          aria-label="Save to favourites"
          title={isFav ? 'Remove from favourites' : 'Save favourite destination'}
          style={{
            position: 'absolute',
            bottom: 12,
            right: 12,
            width: 36,
            height: 36,
            borderRadius: '50%',
            border: 'none',
            background: 'rgba(255,255,255,0.92)',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
          }}
        >
          <Heart
            size={17}
            color={isFav ? '#dc2626' : '#475569'}
            fill={isFav ? '#dc2626' : 'none'}
          />
        </button>
        <span className="card-rating-pill">
          <Star size={13} fill="#f59e0b" color="#f59e0b" />
          {Number(destination.averageRating || 4.7).toFixed(1)}
        </span>
      </div>

      <div className="card-body">
        <div className="card-meta">
          <MapPin size={14} /> {destination.city}, {destination.stateName}
        </div>
        <h3 className="card-title">{destination.name}</h3>
        <p className="card-text">{destination.shortDescription}</p>

        <div className="tag-list">
          <span className="tag">
            <Clock size={12} /> {destination.openingTime} – {destination.closingTime}
          </span>
          <span className="tag tag-green">
            <Ticket size={12} />{' '}
            {String(destination.adultEntryFee).toLowerCase().includes('free')
              ? 'Free Entry'
              : 'Sample / Check Portal'}
          </span>
        </div>

        <div className="card-footer">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
            Best: <strong style={{ color: 'var(--text-main)' }}>{destination.bestSeason}</strong>
          </div>
          <Link to={`/destinations/${destination.id}`} className="btn btn-sm btn-primary">
            Explore <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}
