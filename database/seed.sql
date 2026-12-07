-- ============================================================
-- SMART LOCAL TOURISM BUSINESS PORTAL – INDIA
-- Sample MySQL Seed Script (28 States, 8 Union Territories)
-- Note: Spring Boot DataSeeder.java also auto-seeds on startup!
-- ============================================================
USE smart_local_tourism;

SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE user_favorites;
TRUNCATE TABLE bookings;
TRUNCATE TABLE reviews;
TRUNCATE TABLE gallery;
TRUNCATE TABLE restaurants;
TRUNCATE TABLE travel_packages;
TRUNCATE TABLE tour_guides;
TRUNCATE TABLE homestays;
TRUNCATE TABLE tourist_places;
TRUNCATE TABLE union_territories;
TRUNCATE TABLE states;
TRUNCATE TABLE admin;
TRUNCATE TABLE users;
SET FOREIGN_KEY_CHECKS = 1;

-- Demo Accounts (BCrypt hash corresponds to 'password123' / 'admin123' via DataSeeder)
INSERT INTO users (id, full_name, email, password, phone, city, role, active) VALUES
(1, 'Aarav Sharma', 'aarav@india.in', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '+91 98450 11223', 'Bengaluru', 'USER', TRUE),
(2, 'Portal Admin', 'admin@smartlocal.in', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '+91 11 2345 6789', 'New Delhi', 'ADMIN', TRUE);

INSERT INTO admin (user_id, admin_level, department) VALUES
(2, 'SUPER_ADMIN', 'All-India Tourism Operations');

-- All 28 Indian States
INSERT INTO states (name, code, region, capital, tagline) VALUES
('Andhra Pradesh', 'AP', 'South India', 'Amaravati', 'Essence of Incredible India'),
('Arunachal Pradesh', 'AR', 'North-East India', 'Itanagar', 'Land of the Dawn-Lit Mountains'),
('Assam', 'AS', 'North-East India', 'Dispur', 'Awesome Assam'),
('Bihar', 'BR', 'East India', 'Patna', 'Blissful Bihar'),
('Chhattisgarh', 'CG', 'Central India', 'Raipur', 'Full of Surprises'),
('Goa', 'GA', 'West India', 'Panaji', 'Pearl of the Orient'),
('Gujarat', 'GJ', 'West India', 'Gandhinagar', 'Vibrant Gujarat'),
('Haryana', 'HR', 'North India', 'Chandigarh', 'A Pioneer in Highway Tourism'),
('Himachal Pradesh', 'HP', 'North India', 'Shimla', 'Unforgettable Himachal'),
('Jharkhand', 'JH', 'East India', 'Ranchi', 'Nature''s Hidden Jewel'),
('Karnataka', 'KA', 'South India', 'Bengaluru', 'One State, Many Worlds'),
('Kerala', 'KL', 'South India', 'Thiruvananthapuram', 'God''s Own Country'),
('Madhya Pradesh', 'MP', 'Central India', 'Bhopal', 'The Heart of Incredible India'),
('Maharashtra', 'MH', 'West India', 'Mumbai', 'Unlimited Maharashtra'),
('Manipur', 'MN', 'North-East India', 'Imphal', 'Jewel of Incredible India'),
('Meghalaya', 'ML', 'North-East India', 'Shillong', 'Halfway to Heaven'),
('Mizoram', 'MZ', 'North-East India', 'Aizawl', 'Mystical Mizoram'),
('Nagaland', 'NL', 'North-East India', 'Kohima', 'Land of Festivals'),
('Odisha', 'OD', 'East India', 'Bhubaneswar', 'India''s Best Kept Secret'),
('Punjab', 'PB', 'North India', 'Chandigarh', 'India Begins Here'),
('Rajasthan', 'RJ', 'West India', 'Jaipur', 'Padharo Mhare Desh'),
('Sikkim', 'SK', 'North-East India', 'Gangtok', 'Small but Beautiful'),
('Tamil Nadu', 'TN', 'South India', 'Chennai', 'Enchanting Tamil Nadu'),
('Telangana', 'TS', 'South India', 'Hyderabad', 'It''s All in It'),
('Tripura', 'TR', 'North-East India', 'Agartala', 'Visit Agartala & Unakoti'),
('Uttar Pradesh', 'UP', 'North India', 'Lucknow', 'UP Nahi Dekha Toh India Nahi Dekha'),
('Uttarakhand', 'UK', 'North India', 'Dehradun', 'Simply Heaven'),
('West Bengal', 'WB', 'East India', 'Kolkata', 'Experience Bengal');

-- All 8 Indian Union Territories
INSERT INTO union_territories (name, code, region, capital, tagline) VALUES
('Andaman & Nicobar Islands', 'AN', 'South India', 'Sri Vijaya Puram', 'Emerald, Blue and You'),
('Chandigarh', 'CH', 'North India', 'Chandigarh', 'The City Beautiful'),
('Dadra & Nagar Haveli and Daman & Diu', 'DN', 'West India', 'Daman', 'Coastal Forts & Serenity'),
('Delhi', 'DL', 'North India', 'New Delhi', 'Dildaar Dilli'),
('Jammu & Kashmir', 'JK', 'North India', 'Srinagar / Jammu', 'Paradise on Earth'),
('Ladakh', 'LA', 'North India', 'Leh', 'Land of High Passes'),
('Lakshadweep', 'LD', 'South India', 'Kavaratti', 'Coral Islands of India'),
('Puducherry', 'PY', 'South India', 'Puducherry', 'Give Time a Break');
