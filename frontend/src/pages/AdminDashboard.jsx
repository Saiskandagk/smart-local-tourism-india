import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Plus, Trash2, ShieldCheck, Edit3, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  fetchDestinations,
  fetchStates,
  fetchUnionTerritories,
  fetchHomestays,
  fetchGuides,
  fetchPackages,
  fetchRestaurants,
  fetchReviews,
  fetchAdminAllBookings,
  updateAdminBookingStatus,
  adminCreateItem,
  adminUpdateItem,
  adminDeleteItem,
  fetchAdminUsers,
  toggleAdminUser,
} from '../api/services';

const TABS = [
  { key: 'bookings', label: 'Bookings' },
  { key: 'destinations', label: 'Destinations & Fees/Timings' },
  { key: 'states', label: 'States & UTs (36)' },
  { key: 'homestays', label: 'Homestays' },
  { key: 'guides', label: 'Tour Guides' },
  { key: 'packages', label: 'Packages' },
  { key: 'restaurants', label: 'Restaurants' },
  { key: 'reviews', label: 'Reviews' },
  { key: 'users', label: 'Users' },
];

export default function AdminDashboard({ showToast }) {
  const { user } = useAuth();
  const [tab, setTab] = useState('bookings');

  const [destinations, setDestinations] = useState([]);
  const [states, setStates] = useState([]);
  const [uts, setUts] = useState([]);
  const [homestays, setHomestays] = useState([]);
  const [guides, setGuides] = useState([]);
  const [packages, setPackages] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);

  const [editingDest, setEditingDest] = useState(null);

  const [newDest, setNewDest] = useState({
    name: '', city: '', stateName: 'Karnataka', territoryType: 'STATE', region: 'South India',
    category: 'Historical Monuments', shortDescription: '', description: '',
    imageUrl: '/images/mysore-palace.jpg', locationAddress: '', latitude: 20.5937, longitude: 78.9629,
    adultEntryFee: 'Verify on Official Portal (Sample)', childEntryFee: 'Free / Sample',
    foreignEntryFee: 'Verify on Official Portal (Sample)', openingTime: '9:00 AM', closingTime: '5:30 PM',
    weeklyHoliday: 'Open all days', specialTicketInfo: 'Sample Portal Data — Verify official portal.',
    bestSeason: 'October – March', isPopular: true, isSampleData: true, averageRating: 4.7, reviewCount: 0,
  });

  const [newStay, setNewStay] = useState({
    name: '', destinationId: 1, stateName: 'Karnataka', location: '', address: '',
    roomType: 'Deluxe Cottage', maxGuests: 4, availableRooms: 4, available: true,
    pricePerNight: 3000, checkInTime: '12:00 PM', checkOutTime: '11:00 AM',
    facilities: 'Free Wi-Fi,Local Breakfast,Parking', description: '',
    contactPhone: '+91 98450 00000', imageUrl: '/images/coorg-homestay.jpg', rating: 4.7,
  });

  const [newGuide, setNewGuide] = useState({
    fullName: '', destinationId: 1, stateName: 'Uttar Pradesh', location: '',
    languages: 'Hindi, English', experienceYears: 5, specialty: '', pricePerDay: 1500,
    bio: '', phone: '+91 98450 00000', certified: true, available: true,
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80', rating: 4.8,
  });

  const [newPkg, setNewPkg] = useState({
    title: '', destinationId: 1, stateName: 'Rajasthan', duration: '3 Days / 2 Nights', daysCount: 3,
    pricePerPerson: 7500, accommodation: 'Heritage Hotel / Homestay', highlights: '',
    itinerary: 'Day 1: Arrival & Sightseeing||Day 2: Local Exploration||Day 3: Departure',
    includes: 'Transport, Stay, Breakfast, Guide', imageUrl: '/images/hampi-heritage.jpg',
    maxGroupSize: 12, trending: true, rating: 4.8,
  });

  const [newRest, setNewRest] = useState({
    name: '', destinationId: 1, stateName: 'Gujarat', location: '', cuisineType: 'Regional Traditional',
    famousDishes: '', avgPriceForTwo: 400, priceRange: '₹120 - ₹300',
    openingHours: '8:00 AM - 10:00 PM', weeklyOff: 'Open all days', vegOnly: true,
    description: '', imageUrl: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=1000&q=80', rating: 4.7,
  });

  useEffect(() => {
    if (user?.role === 'ADMIN') {
      fetchDestinations().then(setDestinations);
      fetchStates().then(setStates);
      fetchUnionTerritories().then(setUts);
      fetchHomestays().then(setHomestays);
      fetchGuides().then(setGuides);
      fetchPackages().then(setPackages);
      fetchRestaurants().then(setRestaurants);
      fetchReviews().then(setReviews);
      fetchAdminAllBookings().then(setBookings);
      fetchAdminUsers().then(setUsers);
    }
  }, [user]);

  if (!user || user.role !== 'ADMIN') {
    return <Navigate to="/login" replace />;
  }

  const handleStatusChange = async (id, status) => {
    const updated = await updateAdminBookingStatus(id, status);
    setBookings((prev) => prev.map((b) => (b.id === id ? updated : b)));
    showToast(`Booking status updated to ${status}`);
  };

  const handleDelete = async (resource, id, setter) => {
    await adminDeleteItem(resource, id);
    setter((prev) => prev.filter((item) => item.id !== id));
    showToast('Record deleted successfully.');
  };

  const handleAdd = async (e, resource, payload, resetFn, setter) => {
    e.preventDefault();
    const created = await adminCreateItem(resource, payload);
    setter((prev) => [created, ...prev]);
    resetFn();
    showToast('New record added successfully!');
  };

  const handleSaveDestEdit = async (e) => {
    e.preventDefault();
    const updated = await adminUpdateItem('destinations', editingDest.id, editingDest);
    setDestinations((prev) => prev.map((d) => (d.id === updated.id ? updated : d)));
    setEditingDest(null);
    showToast('Destination, entry fees & timings updated!');
  };

  const handleToggleUser = async (id) => {
    await toggleAdminUser(id);
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, active: !u.active } : u)));
    showToast('User account status updated.');
  };

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ShieldCheck size={28} />
            <h1>All-India Admin Control Dashboard</h1>
          </div>
          <p>
            Manage destinations across 28 states &amp; 8 union territories, update entry fees &amp;
            opening timings, and manage homestays, guides, restaurants, packages, bookings, reviews, and users.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 32 }}>
        <div className="container">
          <div className="grid-4" style={{ marginBottom: 28 }}>
            <div className="info-panel">
              <div className="info-tile-label">States &amp; UTs</div>
              <div className="info-tile-value" style={{ fontSize: '1.7rem', color: 'var(--green-dark)' }}>
                {states.length} States / {uts.length} UTs
              </div>
            </div>
            <div className="info-panel">
              <div className="info-tile-label">Tourist Places</div>
              <div className="info-tile-value" style={{ fontSize: '1.7rem', color: 'var(--blue-dark)' }}>
                {destinations.length}
              </div>
            </div>
            <div className="info-panel">
              <div className="info-tile-label">Stays / Guides / Food</div>
              <div className="info-tile-value" style={{ fontSize: '1.7rem', color: 'var(--teal-accent)' }}>
                {homestays.length} / {guides.length} / {restaurants.length}
              </div>
            </div>
            <div className="info-panel">
              <div className="info-tile-label">Bookings / Reviews / Users</div>
              <div className="info-tile-value" style={{ fontSize: '1.7rem' }}>
                {bookings.length} / {reviews.length} / {users.length}
              </div>
            </div>
          </div>

          <div className="filter-bar">
            <div className="pill-group">
              {TABS.map((t) => (
                <button key={t.key} type="button" className={`pill-btn ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}>
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {tab === 'bookings' && (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>Code</th><th>Traveler</th><th>Type</th><th>Item</th><th>Date</th><th>Total</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.id}>
                      <td><strong>{b.bookingCode}</strong></td>
                      <td>{b.customerName}<div style={{ fontSize: '0.78rem', color: 'var(--text-light)' }}>{b.customerEmail}</div></td>
                      <td>{b.bookingType}</td>
                      <td>{b.itemName}</td>
                      <td>{b.checkInDate}</td>
                      <td>₹{Number(b.totalPrice).toLocaleString('en-IN')}</td>
                      <td>
                        <select className="form-control" style={{ padding: '6px 10px', width: 'auto' }} value={b.status} onChange={(e) => handleStatusChange(b.id, e.target.value)}>
                          <option value="CONFIRMED">CONFIRMED</option>
                          <option value="PENDING">PENDING</option>
                          <option value="COMPLETED">COMPLETED</option>
                          <option value="CANCELLED">CANCELLED</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'destinations' && (
            <div className="grid-2" style={{ alignItems: 'start' }}>
              <form
                className="info-panel"
                onSubmit={(e) =>
                  handleAdd(e, 'destinations', { ...newDest, slug: `${newDest.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}` },
                    () => setNewDest({ ...newDest, name: '', city: '', shortDescription: '', description: '', locationAddress: '' }), setDestinations)
                }
              >
                <h3 style={{ marginBottom: 14 }}>Add Destination</h3>
                <div className="grid-2" style={{ gap: 10 }}>
                  <div className="form-group"><label className="form-label">Name *</label><input className="form-control" required value={newDest.name} onChange={(e) => setNewDest({ ...newDest, name: e.target.value })} /></div>
                  <div className="form-group"><label className="form-label">City *</label><input className="form-control" required value={newDest.city} onChange={(e) => setNewDest({ ...newDest, city: e.target.value })} /></div>
                </div>
                <div className="grid-2" style={{ gap: 10 }}>
                  <div className="form-group"><label className="form-label">State / UT *</label><input className="form-control" required value={newDest.stateName} onChange={(e) => setNewDest({ ...newDest, stateName: e.target.value })} /></div>
                  <div className="form-group">
                    <label className="form-label">Region</label>
                    <select className="form-control" value={newDest.region} onChange={(e) => setNewDest({ ...newDest, region: e.target.value })}>
                      <option>North India</option><option>South India</option><option>East India</option>
                      <option>West India</option><option>Central India</option><option>North-East India</option>
                    </select>
                  </div>
                </div>
                <div className="grid-2" style={{ gap: 10 }}>
                  <div className="form-group"><label className="form-label">Opening Time</label><input className="form-control" value={newDest.openingTime} onChange={(e) => setNewDest({ ...newDest, openingTime: e.target.value })} /></div>
                  <div className="form-group"><label className="form-label">Closing Time</label><input className="form-control" value={newDest.closingTime} onChange={(e) => setNewDest({ ...newDest, closingTime: e.target.value })} /></div>
                </div>
                <div className="form-group"><label className="form-label">Adult Entry Fee</label><input className="form-control" value={newDest.adultEntryFee} onChange={(e) => setNewDest({ ...newDest, adultEntryFee: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Short Description *</label><input className="form-control" required value={newDest.shortDescription} onChange={(e) => setNewDest({ ...newDest, shortDescription: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Address *</label><input className="form-control" required value={newDest.locationAddress} onChange={(e) => setNewDest({ ...newDest, locationAddress: e.target.value })} /></div>
                <button type="submit" className="btn btn-primary"><Plus size={16} /> Add Destination</button>
              </form>

              <div className="table-wrap" style={{ maxHeight: 560, overflowY: 'auto' }}>
                <table>
                  <thead><tr><th>Place</th><th>State</th><th>Timings</th><th>Actions</th></tr></thead>
                  <tbody>
                    {destinations.map((d) => (
                      <tr key={d.id}>
                        <td><strong>{d.name}</strong><div style={{ fontSize: '0.76rem', color: 'var(--text-light)' }}>{d.adultEntryFee}</div></td>
                        <td>{d.stateName}</td>
                        <td style={{ fontSize: '0.8rem' }}>{d.openingTime} – {d.closingTime}</td>
                        <td style={{ display: 'flex', gap: 6 }}>
                          <button type="button" className="btn btn-sm btn-secondary" onClick={() => setEditingDest({ ...d })} title="Edit Fees & Timings"><Edit3 size={14} /></button>
                          <button type="button" className="btn btn-sm btn-danger" onClick={() => handleDelete('destinations', d.id, setDestinations)}><Trash2 size={14} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'states' && (
            <div className="grid-2">
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Code</th><th>State (28)</th><th>Capital</th><th>Region</th></tr></thead>
                  <tbody>
                    {states.map((s) => (
                      <tr key={s.code}><td><strong>{s.code}</strong></td><td>{s.name}</td><td>{s.capital}</td><td>{s.region}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Code</th><th>Union Territory (8)</th><th>Capital</th><th>Region</th></tr></thead>
                  <tbody>
                    {uts.map((u) => (
                      <tr key={u.code}><td><strong>{u.code}</strong></td><td>{u.name}</td><td>{u.capital}</td><td>{u.region}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'homestays' && (
            <div className="grid-2" style={{ alignItems: 'start' }}>
              <form className="info-panel" onSubmit={(e) => handleAdd(e, 'homestays', newStay, () => setNewStay({ ...newStay, name: '', location: '', address: '', description: '' }), setHomestays)}>
                <h3 style={{ marginBottom: 14 }}>Add Homestay</h3>
                <div className="form-group"><label className="form-label">Name *</label><input className="form-control" required value={newStay.name} onChange={(e) => setNewStay({ ...newStay, name: e.target.value })} /></div>
                <div className="grid-2" style={{ gap: 10 }}>
                  <div className="form-group"><label className="form-label">State *</label><input className="form-control" required value={newStay.stateName} onChange={(e) => setNewStay({ ...newStay, stateName: e.target.value })} /></div>
                  <div className="form-group"><label className="form-label">Location *</label><input className="form-control" required value={newStay.location} onChange={(e) => setNewStay({ ...newStay, location: e.target.value })} /></div>
                </div>
                <div className="grid-2" style={{ gap: 10 }}>
                  <div className="form-group"><label className="form-label">Price/Night (₹)</label><input type="number" className="form-control" value={newStay.pricePerNight} onChange={(e) => setNewStay({ ...newStay, pricePerNight: Number(e.target.value) })} /></div>
                  <div className="form-group"><label className="form-label">Address *</label><input className="form-control" required value={newStay.address} onChange={(e) => setNewStay({ ...newStay, address: e.target.value })} /></div>
                </div>
                <div className="form-group"><label className="form-label">Description *</label><textarea rows={2} className="form-control" required value={newStay.description} onChange={(e) => setNewStay({ ...newStay, description: e.target.value })} /></div>
                <button type="submit" className="btn btn-primary"><Plus size={16} /> Add Homestay</button>
              </form>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Name</th><th>State</th><th>Price</th><th>Action</th></tr></thead>
                  <tbody>
                    {homestays.map((h) => (
                      <tr key={h.id}><td><strong>{h.name}</strong></td><td>{h.stateName}</td><td>₹{h.pricePerNight}</td><td><button type="button" className="btn btn-sm btn-danger" onClick={() => handleDelete('homestays', h.id, setHomestays)}><Trash2 size={14} /></button></td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'guides' && (
            <div className="grid-2" style={{ alignItems: 'start' }}>
              <form className="info-panel" onSubmit={(e) => handleAdd(e, 'guides', newGuide, () => setNewGuide({ ...newGuide, fullName: '', location: '', specialty: '' }), setGuides)}>
                <h3 style={{ marginBottom: 14 }}>Add Tour Guide</h3>
                <div className="grid-2" style={{ gap: 10 }}>
                  <div className="form-group"><label className="form-label">Name *</label><input className="form-control" required value={newGuide.fullName} onChange={(e) => setNewGuide({ ...newGuide, fullName: e.target.value })} /></div>
                  <div className="form-group"><label className="form-label">State *</label><input className="form-control" required value={newGuide.stateName} onChange={(e) => setNewGuide({ ...newGuide, stateName: e.target.value })} /></div>
                </div>
                <div className="grid-2" style={{ gap: 10 }}>
                  <div className="form-group"><label className="form-label">Location *</label><input className="form-control" required value={newGuide.location} onChange={(e) => setNewGuide({ ...newGuide, location: e.target.value })} /></div>
                  <div className="form-group"><label className="form-label">Fee/Day (₹)</label><input type="number" className="form-control" value={newGuide.pricePerDay} onChange={(e) => setNewGuide({ ...newGuide, pricePerDay: Number(e.target.value) })} /></div>
                </div>
                <div className="form-group"><label className="form-label">Languages *</label><input className="form-control" required value={newGuide.languages} onChange={(e) => setNewGuide({ ...newGuide, languages: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Specialty *</label><input className="form-control" required value={newGuide.specialty} onChange={(e) => setNewGuide({ ...newGuide, specialty: e.target.value })} /></div>
                <button type="submit" className="btn btn-primary"><Plus size={16} /> Add Guide</button>
              </form>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Guide</th><th>State</th><th>Languages</th><th>Action</th></tr></thead>
                  <tbody>
                    {guides.map((g) => (
                      <tr key={g.id}><td><strong>{g.fullName}</strong></td><td>{g.stateName}</td><td>{g.languages}</td><td><button type="button" className="btn btn-sm btn-danger" onClick={() => handleDelete('guides', g.id, setGuides)}><Trash2 size={14} /></button></td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'packages' && (
            <div className="grid-2" style={{ alignItems: 'start' }}>
              <form className="info-panel" onSubmit={(e) => handleAdd(e, 'packages', newPkg, () => setNewPkg({ ...newPkg, title: '', highlights: '' }), setPackages)}>
                <h3 style={{ marginBottom: 14 }}>Add Travel Package</h3>
                <div className="form-group"><label className="form-label">Title *</label><input className="form-control" required value={newPkg.title} onChange={(e) => setNewPkg({ ...newPkg, title: e.target.value })} /></div>
                <div className="grid-2" style={{ gap: 10 }}>
                  <div className="form-group"><label className="form-label">State *</label><input className="form-control" required value={newPkg.stateName} onChange={(e) => setNewPkg({ ...newPkg, stateName: e.target.value })} /></div>
                  <div className="form-group"><label className="form-label">Price/Person (₹)</label><input type="number" className="form-control" value={newPkg.pricePerPerson} onChange={(e) => setNewPkg({ ...newPkg, pricePerPerson: Number(e.target.value) })} /></div>
                </div>
                <div className="form-group"><label className="form-label">Highlights *</label><input className="form-control" required value={newPkg.highlights} onChange={(e) => setNewPkg({ ...newPkg, highlights: e.target.value })} /></div>
                <button type="submit" className="btn btn-primary"><Plus size={16} /> Add Package</button>
              </form>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Title</th><th>State</th><th>Price</th><th>Action</th></tr></thead>
                  <tbody>
                    {packages.map((p) => (
                      <tr key={p.id}><td><strong>{p.title}</strong></td><td>{p.stateName}</td><td>₹{p.pricePerPerson}</td><td><button type="button" className="btn btn-sm btn-danger" onClick={() => handleDelete('packages', p.id, setPackages)}><Trash2 size={14} /></button></td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'restaurants' && (
            <div className="grid-2" style={{ alignItems: 'start' }}>
              <form className="info-panel" onSubmit={(e) => handleAdd(e, 'restaurants', newRest, () => setNewRest({ ...newRest, name: '', location: '', famousDishes: '' }), setRestaurants)}>
                <h3 style={{ marginBottom: 14 }}>Add Restaurant</h3>
                <div className="grid-2" style={{ gap: 10 }}>
                  <div className="form-group"><label className="form-label">Name *</label><input className="form-control" required value={newRest.name} onChange={(e) => setNewRest({ ...newRest, name: e.target.value })} /></div>
                  <div className="form-group"><label className="form-label">State *</label><input className="form-control" required value={newRest.stateName} onChange={(e) => setNewRest({ ...newRest, stateName: e.target.value })} /></div>
                </div>
                <div className="form-group"><label className="form-label">Location *</label><input className="form-control" required value={newRest.location} onChange={(e) => setNewRest({ ...newRest, location: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Famous Dishes *</label><input className="form-control" required value={newRest.famousDishes} onChange={(e) => setNewRest({ ...newRest, famousDishes: e.target.value })} /></div>
                <button type="submit" className="btn btn-primary"><Plus size={16} /> Add Restaurant</button>
              </form>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Restaurant</th><th>Famous Dishes</th><th>State</th><th>Action</th></tr></thead>
                  <tbody>
                    {restaurants.map((r) => (
                      <tr key={r.id}><td><strong>{r.name}</strong></td><td>{r.famousDishes}</td><td>{r.stateName}</td><td><button type="button" className="btn btn-sm btn-danger" onClick={() => handleDelete('restaurants', r.id, setRestaurants)}><Trash2 size={14} /></button></td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'reviews' && (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Reviewer</th><th>Rating</th><th>Title</th><th>Comment</th><th>Action</th></tr></thead>
                <tbody>
                  {reviews.map((r) => (
                    <tr key={r.id}>
                      <td><strong>{r.reviewerName}</strong></td><td>{r.rating} ★</td><td>{r.title}</td>
                      <td style={{ maxWidth: 380 }}>{r.comment}</td>
                      <td><button type="button" className="btn btn-sm btn-danger" onClick={() => handleDelete('reviews', r.id, setReviews)}><Trash2 size={14} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'users' && (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Name</th><th>Email</th><th>City</th><th>Role</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td><strong>{u.fullName}</strong></td>
                      <td>{u.email}</td>
                      <td>{u.city}</td>
                      <td>{u.role}</td>
                      <td>
                        <span className={`status-badge ${u.active ? 'status-confirmed' : 'status-cancelled'}`}>
                          {u.active ? 'ACTIVE' : 'DISABLED'}
                        </span>
                      </td>
                      <td>
                        <button type="button" className="btn btn-sm btn-secondary" onClick={() => handleToggleUser(u.id)}>
                          {u.active ? 'Disable' : 'Enable'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* Edit Destination Modal (Update Entry Fees & Opening Timings) */}
      {editingDest && (
        <div className="modal-backdrop" onClick={() => setEditingDest(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3>Edit: {editingDest.name}</h3>
              <button type="button" onClick={() => setEditingDest(null)} style={{ background: 'var(--bg-page)', border: 'none', borderRadius: 8, padding: 6, cursor: 'pointer' }}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSaveDestEdit}>
              <div className="grid-2" style={{ gap: 10 }}>
                <div className="form-group"><label className="form-label">Opening Time</label><input className="form-control" value={editingDest.openingTime} onChange={(e) => setEditingDest({ ...editingDest, openingTime: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Closing Time</label><input className="form-control" value={editingDest.closingTime} onChange={(e) => setEditingDest({ ...editingDest, closingTime: e.target.value })} /></div>
              </div>
              <div className="form-group"><label className="form-label">Weekly Holiday</label><input className="form-control" value={editingDest.weeklyHoliday} onChange={(e) => setEditingDest({ ...editingDest, weeklyHoliday: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Adult Entry Fee</label><input className="form-control" value={editingDest.adultEntryFee} onChange={(e) => setEditingDest({ ...editingDest, adultEntryFee: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Child Entry Fee</label><input className="form-control" value={editingDest.childEntryFee} onChange={(e) => setEditingDest({ ...editingDest, childEntryFee: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Foreign Tourist Fee</label><input className="form-control" value={editingDest.foreignEntryFee} onChange={(e) => setEditingDest({ ...editingDest, foreignEntryFee: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Special Ticket Info</label><input className="form-control" value={editingDest.specialTicketInfo || ''} onChange={(e) => setEditingDest({ ...editingDest, specialTicketInfo: e.target.value })} /></div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Save Changes</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
