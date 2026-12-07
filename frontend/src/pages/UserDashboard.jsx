import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Calendar, User, MessageSquare, XCircle, Save, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchMyBookings, cancelBooking, fetchMyReviews, fetchDestinations } from '../api/services';
import StarRating from '../components/StarRating';
import DestinationCard from '../components/DestinationCard';

export default function UserDashboard({ showToast }) {
  const { user, favoriteIds, updateProfile } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [allDestinations, setAllDestinations] = useState([]);
  const [tab, setTab] = useState('bookings');

  const [profileForm, setProfileForm] = useState({
    fullName: user?.fullName || '',
    phone: user?.phone || '',
    city: user?.city || '',
  });

  useEffect(() => {
    if (user) {
      fetchMyBookings(user.id).then(setBookings);
      fetchMyReviews(user.id).then(setReviews);
      fetchDestinations().then(setAllDestinations);
    }
  }, [user]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const favoritePlaces = allDestinations.filter((d) => favoriteIds.includes(d.id));

  const handleCancel = async (id) => {
    const updated = await cancelBooking(id);
    setBookings((prev) => prev.map((b) => (b.id === id ? updated : b)));
    showToast('Booking cancelled.');
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    if (!profileForm.fullName.trim()) return;
    await updateProfile(profileForm);
    showToast('Profile updated successfully!');
  };

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <h1>Welcome, {user.fullName}</h1>
          <p>
            Manage your All-India bookings, saved favourite destinations, profile settings, and reviews.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 36 }}>
        <div className="container">
          <div className="filter-bar">
            <div className="pill-group">
              <button type="button" className={`pill-btn ${tab === 'bookings' ? 'active' : ''}`} onClick={() => setTab('bookings')}>
                <Calendar size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                My Bookings ({bookings.length})
              </button>
              <button type="button" className={`pill-btn ${tab === 'favorites' ? 'active' : ''}`} onClick={() => setTab('favorites')}>
                <Heart size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                Saved Favourites ({favoritePlaces.length})
              </button>
              <button type="button" className={`pill-btn ${tab === 'reviews' ? 'active' : ''}`} onClick={() => setTab('reviews')}>
                <MessageSquare size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                My Reviews ({reviews.length})
              </button>
              <button type="button" className={`pill-btn ${tab === 'profile' ? 'active' : ''}`} onClick={() => setTab('profile')}>
                <User size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                Profile Settings
              </button>
            </div>

            {user.role === 'ADMIN' && (
              <Link to="/admin" className="btn btn-sm btn-primary">
                Open Admin Dashboard →
              </Link>
            )}
          </div>

          {tab === 'bookings' && (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Type</th>
                    <th>Booked Item</th>
                    <th>Dates</th>
                    <th>Guests</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.length === 0 ? (
                    <tr>
                      <td colSpan={8} style={{ textAlign: 'center', padding: 32 }}>
                        No bookings yet. Explore{' '}
                        <Link to="/homestays" style={{ color: 'var(--blue-primary)', fontWeight: 700 }}>Homestays</Link> or{' '}
                        <Link to="/packages" style={{ color: 'var(--blue-primary)', fontWeight: 700 }}>Packages</Link>!
                      </td>
                    </tr>
                  ) : (
                    bookings.map((b) => (
                      <tr key={b.id}>
                        <td><strong>{b.bookingCode}</strong></td>
                        <td>{b.bookingType}</td>
                        <td>{b.itemName}</td>
                        <td>{b.checkInDate}{b.checkOutDate && b.checkOutDate !== b.checkInDate ? ` → ${b.checkOutDate}` : ''}</td>
                        <td>{b.guests}</td>
                        <td><strong>₹{Number(b.totalPrice).toLocaleString('en-IN')}</strong></td>
                        <td>
                          <span className={`status-badge ${b.status === 'CONFIRMED' ? 'status-confirmed' : b.status === 'CANCELLED' ? 'status-cancelled' : 'status-pending'}`}>
                            {b.status}
                          </span>
                        </td>
                        <td>
                          {b.status !== 'CANCELLED' && (
                            <button type="button" className="btn btn-sm btn-danger" onClick={() => handleCancel(b.id)}>
                              <XCircle size={14} /> Cancel
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'favorites' && (
            favoritePlaces.length === 0 ? (
              <div className="info-panel" style={{ textAlign: 'center', padding: 40 }}>
                <p style={{ color: 'var(--text-muted)', marginBottom: 12 }}>
                  No saved destinations yet. Click the heart icon on any place across India to save it here!
                </p>
                <Link to="/destinations" className="btn btn-primary">Explore India</Link>
              </div>
            ) : (
              <div className="grid-3">
                {favoritePlaces.map((dest) => (
                  <DestinationCard key={dest.id} destination={dest} />
                ))}
              </div>
            )
          )}

          {tab === 'reviews' && (
            <div className="grid-2">
              {reviews.length === 0 ? (
                <div className="info-panel">
                  <p style={{ color: 'var(--text-muted)' }}>You have not posted any destination reviews yet.</p>
                </div>
              ) : (
                reviews.map((rev) => (
                  <div key={rev.id} className="info-panel">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <strong>{rev.title}</strong>
                      <StarRating rating={rev.rating} size={15} />
                    </div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 8 }}>{rev.comment}</p>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Visited: {rev.visitDate}</div>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'profile' && (
            <div className="info-panel" style={{ maxWidth: 520 }}>
              <h3 style={{ marginBottom: 16 }}>Traveler Profile</h3>
              <form onSubmit={handleProfileSave}>
                <div className="form-group">
                  <label className="form-label">Email (Account ID)</label>
                  <input type="email" className="form-control" value={user.email} disabled />
                </div>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input type="text" className="form-control" value={profileForm.fullName} onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input type="text" className="form-control" value={profileForm.phone} onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">City</label>
                  <input type="text" className="form-control" value={profileForm.city} onChange={(e) => setProfileForm({ ...profileForm, city: e.target.value })} />
                </div>
                <button type="submit" className="btn btn-primary">
                  <Save size={16} /> Save Profile
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
