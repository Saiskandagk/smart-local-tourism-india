import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Clock,
  Ticket,
  CalendarOff,
  Sun,
  ArrowLeft,
  Star,
  Home,
  Users,
  Utensils,
  Heart,
  Info,
  ImagePlus,
} from 'lucide-react';
import {
  fetchDestinationById,
  fetchDestinations,
  fetchReviews,
  createReview,
  fetchHomestays,
  fetchGuides,
  fetchRestaurants,
} from '../api/services';
import { useAuth } from '../context/AuthContext';
import InteractiveMap from '../components/InteractiveMap';
import WeatherWidget from '../components/WeatherWidget';
import StarRating from '../components/StarRating';
import BookingModal from '../components/BookingModal';

export default function DestinationDetailPage({ showToast }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, favoriteIds, toggleFavorite } = useAuth();

  const [destination, setDestination] = useState(null);
  const [nearbyPlaces, setNearbyPlaces] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [reviewSort, setReviewSort] = useState('latest');
  const [homestays, setHomestays] = useState([]);
  const [guides, setGuides] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  const [rating, setRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [comment, setComment] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [visitDate, setVisitDate] = useState(new Date().toISOString().split('T')[0]);
  const [reviewErr, setReviewErr] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const [bookingModal, setBookingModal] = useState({ open: false, type: 'HOMESTAY', item: null });

  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetchDestinationById(id),
      fetchDestinations(),
      fetchReviews(id, reviewSort),
      fetchHomestays({ destinationId: id }),
      fetchGuides({ destinationId: id }),
      fetchRestaurants({ destinationId: id }),
    ]).then(([dest, allDests, revs, stays, gds, rests]) => {
      setDestination(dest);
      if (dest) {
        setNearbyPlaces(
          allDests.filter(
            (d) => d.id !== dest.id && (d.stateName === dest.stateName || d.region === dest.region)
          ).slice(0, 4)
        );
      }
      setReviews(revs);
      setHomestays(stays);
      setGuides(gds);
      setRestaurants(rests);
      setLoading(false);
    });
  }, [id, reviewSort]);

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1500000) {
      setReviewErr('Please select an image smaller than 1.5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setPhotoUrl(String(reader.result || ''));
    reader.readAsDataURL(file);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    if (comment.trim().length < 5) {
      setReviewErr('Please write at least 5 characters in your review.');
      return;
    }
    setReviewErr('');
    setSubmittingReview(true);
    try {
      const saved = await createReview(
        {
          destinationId: Number(id),
          rating,
          title: reviewTitle.trim(),
          comment: comment.trim(),
          photoUrl,
          visitDate,
        },
        user
      );
      setReviews((prev) => [saved, ...prev]);
      setReviewTitle('');
      setComment('');
      setPhotoUrl('');
      showToast('Thank you! Your 5-star review has been published.');
    } catch (err) {
      setReviewErr(err.message || 'Unable to submit review.');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="container section">
        <p>Loading destination details...</p>
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="container section">
        <h2>Destination not found</h2>
        <Link to="/destinations" className="btn btn-primary" style={{ marginTop: 14 }}>
          Back to Destinations
        </Link>
      </div>
    );
  }

  const isFav = favoriteIds.includes(destination.id);

  return (
    <div>
      {/* Hero Banner */}
      <section className="hero" style={{ minHeight: 400, backgroundImage: `url('${destination.imageUrl}')` }}>
        <div className="container">
          <div className="hero-content">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
              <Link to="/destinations" className="btn btn-sm btn-outline-white">
                <ArrowLeft size={15} /> All Destinations
              </Link>
              <button
                type="button"
                className="btn btn-sm btn-outline-white"
                onClick={() => (user ? toggleFavorite(destination.id) : navigate('/login'))}
              >
                <Heart size={15} fill={isFav ? '#ef4444' : 'none'} color={isFav ? '#ef4444' : '#fff'} />
                {isFav ? 'Saved in Favourites' : 'Save Favourite'}
              </button>
            </div>
            <div className="hero-badge">
              {destination.category} • {destination.stateName} ({destination.region})
            </div>
            <h1>{destination.name}</h1>
            <p style={{ marginBottom: 12 }}>{destination.shortDescription}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, fontSize: '0.92rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={16} /> {destination.locationAddress}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Star size={16} fill="#f59e0b" color="#f59e0b" />
                {Number(destination.averageRating || 4.7).toFixed(1)} ({reviews.length} reviews)
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 42 }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start', gap: 28 }}>
            {/* Left Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div className="info-panel">
                <h2 style={{ fontSize: '1.45rem', marginBottom: 12 }}>About {destination.name}</h2>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.75 }}>{destination.description}</p>
              </div>

              {/* Entry Fees & Opening Timings */}
              <div className="info-panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <h3 style={{ fontSize: '1.25rem' }}>Entry Fees &amp; Opening Timings</h3>
                  {destination.isSampleData && (
                    <span className="tag">Sample Portal Data</span>
                  )}
                </div>

                <div className="info-grid">
                  <div className="info-tile">
                    <div className="info-tile-label"><Ticket size={13} /> Adult Ticket</div>
                    <div className="info-tile-value" style={{ fontSize: '0.95rem', color: 'var(--green-dark)' }}>
                      {destination.adultEntryFee}
                    </div>
                  </div>
                  <div className="info-tile">
                    <div className="info-tile-label"><Ticket size={13} /> Child Ticket</div>
                    <div className="info-tile-value" style={{ fontSize: '0.95rem', color: 'var(--blue-dark)' }}>
                      {destination.childEntryFee}
                    </div>
                  </div>
                  <div className="info-tile">
                    <div className="info-tile-label"><Clock size={13} /> Opening &amp; Closing</div>
                    <div className="info-tile-value" style={{ fontSize: '0.95rem' }}>
                      {destination.openingTime} – {destination.closingTime}
                    </div>
                  </div>
                  <div className="info-tile">
                    <div className="info-tile-label"><CalendarOff size={13} /> Weekly Holiday</div>
                    <div className="info-tile-value" style={{ fontSize: '0.92rem' }}>
                      {destination.weeklyHoliday}
                    </div>
                  </div>
                  <div className="info-tile">
                    <div className="info-tile-label">Foreign Tourist Ticket</div>
                    <div className="info-tile-value" style={{ fontSize: '0.92rem' }}>
                      {destination.foreignEntryFee}
                    </div>
                  </div>
                  <div className="info-tile">
                    <div className="info-tile-label"><Sun size={13} /> Best Season</div>
                    <div className="info-tile-value" style={{ fontSize: '0.92rem' }}>
                      {destination.bestSeason}
                    </div>
                  </div>
                </div>

                {destination.specialTicketInfo && (
                  <div
                    style={{
                      marginTop: 14,
                      padding: 12,
                      borderRadius: 10,
                      background: 'var(--blue-tint)',
                      color: 'var(--blue-dark)',
                      fontSize: '0.84rem',
                      display: 'flex',
                      gap: 8,
                    }}
                  >
                    <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{destination.specialTicketInfo}</span>
                  </div>
                )}
              </div>

              {/* Nearby Homestays, Guides & Restaurants */}
              {homestays.length > 0 && (
                <div className="info-panel">
                  <h3 style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                    <Home size={18} color="#059669" /> Nearby Homestays
                  </h3>
                  {homestays.map((stay) => (
                    <div key={stay.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '12px 0', borderTop: '1px solid var(--border-subtle)' }}>
                      <div>
                        <strong>{stay.name}</strong>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                          {stay.roomType} • ₹{stay.pricePerNight}/night • Check-in {stay.checkInTime}
                        </div>
                      </div>
                      <button type="button" className="btn btn-sm btn-primary" onClick={() => setBookingModal({ open: true, type: 'HOMESTAY', item: stay })}>
                        Book
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {guides.length > 0 && (
                <div className="info-panel">
                  <h3 style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                    <Users size={18} color="#0284c7" /> Local Tour Guides Here
                  </h3>
                  {guides.map((g) => (
                    <div key={g.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '12px 0', borderTop: '1px solid var(--border-subtle)' }}>
                      <div>
                        <strong>{g.fullName}</strong>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                          {g.languages} • ₹{g.pricePerDay}/day
                        </div>
                      </div>
                      <button type="button" className="btn btn-sm btn-secondary" onClick={() => setBookingModal({ open: true, type: 'GUIDE', item: g })}>
                        Hire Guide
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {restaurants.length > 0 && (
                <div className="info-panel">
                  <h3 style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                    <Utensils size={18} color="#0f766e" /> Nearby Local Food
                  </h3>
                  {restaurants.map((r) => (
                    <div key={r.id} style={{ padding: '10px 0', borderTop: '1px solid var(--border-subtle)' }}>
                      <strong>{r.name}</strong>{' '}
                      <span style={{ fontSize: '0.8rem', color: 'var(--green-dark)', fontWeight: 600 }}>({r.cuisineType})</span>
                      <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                        Famous: {r.famousDishes} • {r.priceRange}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {nearbyPlaces.length > 0 && (
                <div className="info-panel">
                  <h3 style={{ fontSize: '1.15rem', marginBottom: 12 }}>Nearby Attractions in {destination.stateName} / {destination.region}</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {nearbyPlaces.map((np) => (
                      <Link key={np.id} to={`/destinations/${np.id}`} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 12px', borderRadius: 10, background: 'var(--bg-page)', fontWeight: 600 }}>
                        <span>{np.name} ({np.city})</span>
                        <span style={{ color: 'var(--blue-primary)' }}>Explore →</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Weather, Map, Reviews with Photo Upload & Filters */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <WeatherWidget
                lat={destination.latitude}
                lon={destination.longitude}
                location={`${destination.name}, ${destination.stateName}`}
              />

              <InteractiveMap
                destinations={[destination, ...nearbyPlaces]}
                center={[destination.latitude, destination.longitude]}
                zoom={9}
                height={320}
                selectedId={destination.id}
              />

              <div className="info-panel">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <h3 style={{ fontSize: '1.2rem' }}>Reviews &amp; Ratings ({reviews.length})</h3>
                  <div className="pill-group">
                    <button
                      type="button"
                      className={`pill-btn ${reviewSort === 'latest' ? 'active' : ''}`}
                      onClick={() => setReviewSort('latest')}
                    >
                      Latest
                    </button>
                    <button
                      type="button"
                      className={`pill-btn ${reviewSort === 'highest' ? 'active' : ''}`}
                      onClick={() => setReviewSort('highest')}
                    >
                      Highest Rated
                    </button>
                  </div>
                </div>

                <form
                  onSubmit={handleReviewSubmit}
                  style={{ background: 'var(--bg-page)', padding: 16, borderRadius: 14, marginBottom: 20, border: '1px solid var(--border-subtle)' }}
                >
                  <div style={{ marginBottom: 10 }}>
                    <label className="form-label">Your 5-Star Rating</label>
                    <StarRating rating={rating} interactive onChange={setRating} size={22} />
                  </div>
                  <div className="grid-2" style={{ gap: 10 }}>
                    <div className="form-group">
                      <input type="text" className="form-control" placeholder="Review headline" value={reviewTitle} onChange={(e) => setReviewTitle(e.target.value)} />
                    </div>
                    <div className="form-group">
                      <input type="date" className="form-control" value={visitDate} onChange={(e) => setVisitDate(e.target.value)} />
                    </div>
                  </div>
                  <div className="form-group" style={{ marginBottom: 10 }}>
                    <textarea
                      rows={3}
                      className="form-control"
                      placeholder={user ? 'Share tips on timings, local food, or guides...' : 'Log in to post a verified review...'}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                    />
                  </div>
                  <div className="form-group" style={{ marginBottom: 10 }}>
                    <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <ImagePlus size={15} color="#059669" /> Upload Travel Photo (Optional)
                    </label>
                    <input type="file" accept="image/*" className="form-control" onChange={handlePhotoUpload} />
                    {photoUrl && (
                      <img src={photoUrl} alt="Upload preview" style={{ marginTop: 8, height: 90, borderRadius: 10, objectFit: 'cover' }} />
                    )}
                    {reviewErr && <div className="form-error">{reviewErr}</div>}
                  </div>
                  <button type="submit" className="btn btn-sm btn-primary" disabled={submittingReview}>
                    {user ? (submittingReview ? 'Posting...' : 'Submit Review') : 'Login to Review'}
                  </button>
                </form>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {reviews.length === 0 ? (
                    <p style={{ color: 'var(--text-muted)' }}>Be the first traveler to review {destination.name}!</p>
                  ) : (
                    reviews.map((rev) => (
                      <div key={rev.id} style={{ padding: 14, borderRadius: 12, border: '1px solid var(--border-subtle)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                          <strong>{rev.title}</strong>
                          <StarRating rating={rev.rating} size={14} />
                        </div>
                        <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: 8 }}>{rev.comment}</p>
                        {rev.photoUrl && (
                          <img src={rev.photoUrl} alt="Traveler upload" style={{ maxHeight: 160, borderRadius: 10, objectFit: 'cover', marginBottom: 8 }} />
                        )}
                        <div style={{ fontSize: '0.77rem', color: 'var(--text-light)' }}>
                          By {rev.reviewerName} • Visited {rev.visitDate}
                        </div>
                      </div>
                    ))
                  )}
                </div>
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
        onSuccess={(b) => showToast(`Booking ${b.bookingCode} confirmed!`)}
      />
    </div>
  );
}
