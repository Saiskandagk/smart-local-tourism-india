import { useState, useMemo } from 'react';
import { X, CheckCircle2, Calendar, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { createBooking } from '../api/services';

export default function BookingModal({
  isOpen,
  onClose,
  bookingType, // 'HOMESTAY' | 'GUIDE' | 'PACKAGE'
  item,
  onSuccess,
}) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrowStr = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [customerName, setCustomerName] = useState(user?.fullName || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '');
  const [checkInDate, setCheckInDate] = useState(todayStr);
  const [checkOutDate, setCheckOutDate] = useState(tomorrowStr);
  const [guests, setGuests] = useState(2);
  const [specialRequests, setSpecialRequests] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const unitPrice = useMemo(() => {
    if (!item) return 0;
    if (bookingType === 'HOMESTAY') return Number(item.pricePerNight || 0);
    if (bookingType === 'GUIDE') return Number(item.pricePerDay || 0);
    return Number(item.pricePerPerson || 0);
  }, [item, bookingType]);

  const nightsOrDays = useMemo(() => {
    if (bookingType === 'PACKAGE') return 1;
    const d1 = new Date(checkInDate);
    const d2 = new Date(checkOutDate);
    const diff = Math.ceil((d2 - d1) / 86400000);
    return diff > 0 ? diff : 1;
  }, [checkInDate, checkOutDate, bookingType]);

  const totalPrice = useMemo(() => {
    if (bookingType === 'PACKAGE') return unitPrice * Number(guests || 1);
    return unitPrice * nightsOrDays;
  }, [bookingType, unitPrice, guests, nightsOrDays]);

  if (!isOpen || !item) return null;

  const itemTitle = item.name || item.fullName || item.title;

  const validate = () => {
    const errs = {};
    if (!customerName.trim() || customerName.trim().length < 2) {
      errs.customerName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
      errs.customerEmail = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s-]{8,16}$/.test(customerPhone.trim())) {
      errs.customerPhone = 'Please enter a valid phone number.';
    }
    if (!checkInDate) {
      errs.checkInDate = 'Select a start date.';
    }
    if (bookingType !== 'PACKAGE' && checkOutDate && checkOutDate < checkInDate) {
      errs.checkOutDate = 'End date must be on or after start date.';
    }
    if (guests < 1 || guests > 20) {
      errs.guests = 'Guests must be between 1 and 20.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      onClose();
      navigate('/login');
      return;
    }
    if (!validate()) return;

    setSubmitting(true);
    try {
      const booking = await createBooking(
        {
          bookingType,
          referenceId: item.id,
          itemName: itemTitle,
          customerName: customerName.trim(),
          customerEmail: customerEmail.trim(),
          customerPhone: customerPhone.trim(),
          checkInDate,
          checkOutDate: bookingType === 'PACKAGE' ? checkInDate : checkOutDate,
          guests: Number(guests),
          totalPrice,
          specialRequests: specialRequests.trim(),
        },
        user
      );
      onSuccess && onSuccess(booking);
      onClose();
    } catch (err) {
      setErrors({ submit: err.message || 'Could not complete booking.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <span className="section-eyebrow" style={{ marginBottom: 4 }}>
              {bookingType} BOOKING
            </span>
            <h3 style={{ fontSize: '1.25rem' }}>{itemTitle}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{ background: 'var(--bg-page)', border: 'none', borderRadius: 10, padding: 8, cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>

        {!user && (
          <div
            style={{
              background: '#fef3c7',
              color: '#92400e',
              padding: 12,
              borderRadius: 12,
              marginBottom: 16,
              fontSize: '0.88rem',
              fontWeight: 600,
            }}
          >
            Please log in first to confirm and save bookings to your dashboard.
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input
              type="text"
              className="form-control"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Enter traveler full name"
            />
            {errors.customerName && <div className="form-error">{errors.customerName}</div>}
          </div>

          <div className="grid-2" style={{ gap: 12 }}>
            <div className="form-group">
              <label className="form-label">Email *</label>
              <input
                type="email"
                className="form-control"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="you@example.com"
              />
              {errors.customerEmail && <div className="form-error">{errors.customerEmail}</div>}
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number *</label>
              <input
                type="tel"
                className="form-control"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="+91 98450 00000"
              />
              {errors.customerPhone && <div className="form-error">{errors.customerPhone}</div>}
            </div>
          </div>

          <div className="grid-2" style={{ gap: 12 }}>
            <div className="form-group">
              <label className="form-label">
                <Calendar size={14} style={{ verticalAlign: 'middle' }} />{' '}
                {bookingType === 'PACKAGE' ? 'Travel Start Date *' : 'Check-in / Start Date *'}
              </label>
              <input
                type="date"
                className="form-control"
                min={todayStr}
                value={checkInDate}
                onChange={(e) => setCheckInDate(e.target.value)}
              />
              {errors.checkInDate && <div className="form-error">{errors.checkInDate}</div>}
            </div>

            {bookingType !== 'PACKAGE' ? (
              <div className="form-group">
                <label className="form-label">Check-out / End Date *</label>
                <input
                  type="date"
                  className="form-control"
                  min={checkInDate || todayStr}
                  value={checkOutDate}
                  onChange={(e) => setCheckOutDate(e.target.value)}
                />
                {errors.checkOutDate && <div className="form-error">{errors.checkOutDate}</div>}
              </div>
            ) : (
              <div className="form-group">
                <label className="form-label">
                  <Users size={14} style={{ verticalAlign: 'middle' }} /> Travelers *
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  className="form-control"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                />
                {errors.guests && <div className="form-error">{errors.guests}</div>}
              </div>
            )}
          </div>

          {bookingType !== 'PACKAGE' && (
            <div className="form-group">
              <label className="form-label">Number of Guests *</label>
              <input
                type="number"
                min={1}
                max={20}
                className="form-control"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
              />
              {errors.guests && <div className="form-error">{errors.guests}</div>}
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Special Requests (Optional)</label>
            <textarea
              rows={2}
              className="form-control"
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              placeholder="Early check-in, vegetarian food, language preference..."
            />
          </div>

          <div
            style={{
              background: 'var(--gradient-soft)',
              padding: 16,
              borderRadius: 14,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 18,
            }}
          >
            <div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                {bookingType === 'PACKAGE'
                  ? `₹${unitPrice.toLocaleString('en-IN')} × ${guests} traveler(s)`
                  : `₹${unitPrice.toLocaleString('en-IN')} × ${nightsOrDays} day(s)/night(s)`}
              </div>
              <strong style={{ fontSize: '0.95rem', color: 'var(--green-dark)' }}>
                Total Payable
              </strong>
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--green-dark)' }}>
              ₹{totalPrice.toLocaleString('en-IN')}
            </div>
          </div>

          {errors.submit && (
            <div className="form-error" style={{ marginBottom: 12 }}>
              {errors.submit}
            </div>
          )}

          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              <CheckCircle2 size={18} />{' '}
              {user ? (submitting ? 'Confirming...' : 'Confirm Booking') : 'Login to Book'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
