import { Link } from 'react-router-dom';
import { Compass, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <span
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: 'rgba(255,255,255,0.16)',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <Compass size={22} />
              </span>
              <div>
                <strong style={{ fontSize: '1.1rem', color: '#fff' }}>
                  SMART LOCAL TOURISM – INDIA
                </strong>
                <div style={{ fontSize: '0.78rem', opacity: 0.85 }}>
                  28 States • 8 Union Territories • Local Businesses
                </div>
              </div>
            </div>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, maxWidth: 340 }}>
              Empowering India&apos;s local homestay hosts, certified tour guides,
              authentic regional kitchens, and travel operators with smart digital
              discovery, live weather, and verified bookings.
            </p>
          </div>

          <div>
            <h4>Explore India</h4>
            <ul>
              <li><Link to="/destinations">All-India Tourist Places</Link></li>
              <li><Link to="/homestays">Local Homestays</Link></li>
              <li><Link to="/guides">Certified Tour Guides</Link></li>
              <li><Link to="/packages">Travel Packages</Link></li>
            </ul>
          </div>

          <div>
            <h4>Traveler Tools</h4>
            <ul>
              <li><Link to="/food">Indian Food Discovery</Link></li>
              <li><Link to="/gallery">India Photo Gallery</Link></li>
              <li><Link to="/map-weather">Live India Map &amp; Weather</Link></li>
              <li><Link to="/dashboard">Bookings &amp; Favourites</Link></li>
            </ul>
          </div>

          <div>
            <h4>Connect</h4>
            <ul>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MapPin size={15} /> New Delhi &amp; Bengaluru, India
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Phone size={15} /> +91 11 2345 6789
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={15} /> support@smartlocal.in
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Smart Local Tourism Business Portal • Incredible India</span>
          <span>React + Tailwind CSS + Java Spring Boot + MySQL</span>
        </div>
      </div>
    </footer>
  );
}
