-- ============================================================
-- SMART LOCAL TOURISM BUSINESS PORTAL – INDIA
-- Complete MySQL Schema (All 28 States & 8 Union Territories)
-- ============================================================

CREATE DATABASE IF NOT EXISTS smart_local_tourism
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE smart_local_tourism;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    city VARCHAR(80),
    role VARCHAR(20) NOT NULL DEFAULT 'USER',
    active BOOLEAN NOT NULL DEFAULT TRUE,
    reset_token VARCHAR(120),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 2. Admin Table
CREATE TABLE IF NOT EXISTS admin (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    admin_level VARCHAR(50) NOT NULL DEFAULT 'SUPER_ADMIN',
    department VARCHAR(100) NOT NULL DEFAULT 'All-India Tourism Operations',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_admin_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 3. Indian States Table (All 28 States)
CREATE TABLE IF NOT EXISTS states (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    code VARCHAR(10) NOT NULL UNIQUE,
    region VARCHAR(40) NOT NULL,
    capital VARCHAR(80) NOT NULL,
    tagline VARCHAR(200),
    image_url VARCHAR(500)
);

-- 4. Indian Union Territories Table (All 8 Union Territories)
CREATE TABLE IF NOT EXISTS union_territories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL UNIQUE,
    code VARCHAR(10) NOT NULL UNIQUE,
    region VARCHAR(40) NOT NULL,
    capital VARCHAR(80) NOT NULL,
    tagline VARCHAR(200),
    image_url VARCHAR(500)
);

-- 5. Tourist Places Across India
CREATE TABLE IF NOT EXISTS tourist_places (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(140) NOT NULL,
    slug VARCHAR(140) NOT NULL UNIQUE,
    city VARCHAR(90) NOT NULL,
    state_name VARCHAR(120) NOT NULL,
    territory_type VARCHAR(25) NOT NULL DEFAULT 'STATE', -- STATE | UNION_TERRITORY
    region VARCHAR(40) NOT NULL, -- North India, South India, East India, West India, Central India, North-East India
    category VARCHAR(60) NOT NULL, -- Historical Monuments, Beaches, Mountains, Waterfalls, Temples, Wildlife, Culture & Heritage
    short_description VARCHAR(320) NOT NULL,
    description TEXT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    location_address VARCHAR(255) NOT NULL,
    latitude DOUBLE NOT NULL,
    longitude DOUBLE NOT NULL,
    adult_entry_fee VARCHAR(80) NOT NULL DEFAULT 'Sample / Verify on Official Portal',
    child_entry_fee VARCHAR(80) NOT NULL DEFAULT 'Sample / Verify on Official Portal',
    foreign_entry_fee VARCHAR(80) NOT NULL DEFAULT 'Sample / Verify on Official Portal',
    opening_time VARCHAR(50) NOT NULL,
    closing_time VARCHAR(50) NOT NULL,
    weekly_holiday VARCHAR(100) NOT NULL,
    special_ticket_info VARCHAR(300),
    best_season VARCHAR(80),
    is_popular BOOLEAN NOT NULL DEFAULT TRUE,
    is_sample_data BOOLEAN NOT NULL DEFAULT TRUE,
    average_rating DOUBLE NOT NULL DEFAULT 4.6,
    review_count INT NOT NULL DEFAULT 0,
    state_id BIGINT,
    ut_id BIGINT,
    CONSTRAINT fk_place_state FOREIGN KEY (state_id) REFERENCES states(id) ON DELETE SET NULL,
    CONSTRAINT fk_place_ut FOREIGN KEY (ut_id) REFERENCES union_territories(id) ON DELETE SET NULL
);

-- 6. Homestays Table
CREATE TABLE IF NOT EXISTS homestays (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    destination_id BIGINT,
    state_name VARCHAR(120) NOT NULL,
    location VARCHAR(150) NOT NULL,
    address VARCHAR(255) NOT NULL,
    room_type VARCHAR(100) NOT NULL,
    max_guests INT NOT NULL DEFAULT 4,
    available_rooms INT NOT NULL DEFAULT 5,
    available BOOLEAN NOT NULL DEFAULT TRUE,
    price_per_night DECIMAL(10, 2) NOT NULL,
    check_in_time VARCHAR(40) NOT NULL DEFAULT '12:00 PM',
    check_out_time VARCHAR(40) NOT NULL DEFAULT '11:00 AM',
    facilities VARCHAR(500) NOT NULL,
    description TEXT,
    contact_phone VARCHAR(25),
    contact_email VARCHAR(120),
    image_url VARCHAR(500),
    rating DOUBLE NOT NULL DEFAULT 4.7,
    CONSTRAINT fk_homestay_place FOREIGN KEY (destination_id) REFERENCES tourist_places(id) ON DELETE SET NULL
);

-- 7. Tour Guides Table
CREATE TABLE IF NOT EXISTS tour_guides (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    destination_id BIGINT,
    state_name VARCHAR(120) NOT NULL,
    location VARCHAR(120) NOT NULL,
    languages VARCHAR(200) NOT NULL,
    experience_years INT NOT NULL DEFAULT 1,
    specialty VARCHAR(150) NOT NULL,
    price_per_day DECIMAL(10, 2) NOT NULL,
    bio TEXT,
    phone VARCHAR(25),
    certified BOOLEAN NOT NULL DEFAULT TRUE,
    available BOOLEAN NOT NULL DEFAULT TRUE,
    image_url VARCHAR(500),
    rating DOUBLE NOT NULL DEFAULT 4.8,
    CONSTRAINT fk_guide_place FOREIGN KEY (destination_id) REFERENCES tourist_places(id) ON DELETE SET NULL
);

-- 8. Restaurants & Local Food Discovery Table
CREATE TABLE IF NOT EXISTS restaurants (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    destination_id BIGINT,
    state_name VARCHAR(120) NOT NULL,
    location VARCHAR(150) NOT NULL,
    cuisine_type VARCHAR(100) NOT NULL,
    famous_dishes VARCHAR(300) NOT NULL,
    avg_price_for_two DECIMAL(10, 2) NOT NULL,
    price_range VARCHAR(100) NOT NULL,
    opening_hours VARCHAR(120) NOT NULL,
    weekly_off VARCHAR(60) NOT NULL DEFAULT 'Open all days',
    veg_only BOOLEAN NOT NULL DEFAULT FALSE,
    description TEXT,
    image_url VARCHAR(500),
    rating DOUBLE NOT NULL DEFAULT 4.7,
    CONSTRAINT fk_restaurant_place FOREIGN KEY (destination_id) REFERENCES tourist_places(id) ON DELETE SET NULL
);

-- 9. Travel Packages Table
CREATE TABLE IF NOT EXISTS travel_packages (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(160) NOT NULL,
    destination_id BIGINT,
    state_name VARCHAR(120) NOT NULL,
    duration VARCHAR(60) NOT NULL,
    days_count INT NOT NULL DEFAULT 3,
    price_per_person DECIMAL(10, 2) NOT NULL,
    accommodation VARCHAR(180) NOT NULL,
    highlights VARCHAR(320),
    itinerary TEXT NOT NULL,
    includes VARCHAR(320) NOT NULL,
    image_url VARCHAR(500),
    max_group_size INT NOT NULL DEFAULT 12,
    trending BOOLEAN NOT NULL DEFAULT TRUE,
    rating DOUBLE NOT NULL DEFAULT 4.8,
    CONSTRAINT fk_package_place FOREIGN KEY (destination_id) REFERENCES tourist_places(id) ON DELETE SET NULL
);

-- 10. Bookings Table
CREATE TABLE IF NOT EXISTS bookings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    booking_code VARCHAR(30) NOT NULL UNIQUE,
    user_id BIGINT,
    booking_type VARCHAR(20) NOT NULL, -- HOMESTAY, GUIDE, PACKAGE
    reference_id BIGINT NOT NULL,
    item_name VARCHAR(160) NOT NULL,
    customer_name VARCHAR(120) NOT NULL,
    customer_email VARCHAR(120) NOT NULL,
    customer_phone VARCHAR(25) NOT NULL,
    check_in_date DATE NOT NULL,
    check_out_date DATE,
    guests INT NOT NULL DEFAULT 1,
    total_price DECIMAL(10, 2) NOT NULL,
    special_requests VARCHAR(500),
    status VARCHAR(20) NOT NULL DEFAULT 'CONFIRMED',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_booking_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- 11. Reviews Table (With Travel Photo Upload Support)
CREATE TABLE IF NOT EXISTS reviews (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT,
    destination_id BIGINT NOT NULL,
    reviewer_name VARCHAR(100) NOT NULL,
    rating INT NOT NULL,
    title VARCHAR(150),
    comment TEXT NOT NULL,
    photo_url LONGTEXT,
    visit_date DATE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_review_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    CONSTRAINT fk_review_place FOREIGN KEY (destination_id) REFERENCES tourist_places(id) ON DELETE CASCADE,
    CONSTRAINT chk_review_rating CHECK (rating >= 1 AND rating <= 5)
);

-- 12. Gallery Table
CREATE TABLE IF NOT EXISTS gallery (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    category VARCHAR(80) NOT NULL,
    state_name VARCHAR(120) NOT NULL,
    location VARCHAR(120) NOT NULL,
    destination_id BIGINT,
    caption VARCHAR(300),
    image_url VARCHAR(500) NOT NULL,
    CONSTRAINT fk_gallery_place FOREIGN KEY (destination_id) REFERENCES tourist_places(id) ON DELETE SET NULL
);

-- 13. Saved Favourite Destinations Table
CREATE TABLE IF NOT EXISTS user_favorites (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    destination_id BIGINT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_user_dest (user_id, destination_id),
    CONSTRAINT fk_fav_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_fav_place FOREIGN KEY (destination_id) REFERENCES tourist_places(id) ON DELETE CASCADE
);
