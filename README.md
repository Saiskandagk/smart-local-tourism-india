# Smart Local Tourism Business Portal – India

A complete, modern, responsive **full-stack web application** covering **all 28 Indian States and 8 Union Territories** — connecting tourists with local homestays, certified tour guides, travel packages, and regional restaurants — built with **React.js, HTML5, CSS3, Tailwind CSS, JavaScript, Java Spring Boot 3, Spring Security (JWT), and MySQL**.

---

## Project Folder Structure

```text
SMART LOCAL/
├── backend/                     # Java 17 + Spring Boot 3 + JPA + Spring Security JWT + MySQL
│   ├── pom.xml
│   └── src/main/
│       ├── resources/
│       │   └── application.properties
│       └── java/com/smartlocal/tourism/
│           ├── SmartLocalApplication.java
│           ├── config/          # SecurityConfig (JWT & CORS), DataSeeder (28 States, 8 UTs, 75+ Places)
│           ├── security/        # JwtUtil, JwtAuthFilter, CustomUserDetailsService
│           ├── model/           # 13 JPA Entities (User, AdminAccount, State, UnionTerritory, Destination, Homestay, TourGuide, Restaurant, TravelPackage, Booking, Review, GalleryPhoto, UserFavorite)
│           ├── repository/      # Spring Data JPA Repositories
│           ├── dto/             # Validated Request/Response DTOs
│           ├── service/         # AuthService, ReviewService, BookingService, WeatherService
│           ├── controller/      # REST Controllers (Auth, StateUt, Destination, Homestay, Guide, Package, Restaurant, Gallery, Review, Favorite, Booking, Weather, Admin)
│           └── exception/       # GlobalExceptionHandler
├── database/
│   ├── schema.sql               # MySQL DDL for all 13 tables & relationships
│   └── seed.sql                 # States, Union Territories & sample accounts
└── frontend/                    # React 18 + Vite + Tailwind CSS + React Router + Leaflet OpenStreetMap
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── vite.config.js
    ├── public/images/           # Local high-res tourism images
    └── src/
        ├── api/                 # Axios client & REST API services
        ├── context/             # AuthContext (Login, Register, Forgot Password, Favourites)
        ├── data/                # Pan-India dataset (28 States, 8 UTs, 75+ Places, 10+ Local Foods)
        ├── components/          # Navbar, Footer, DestinationCard, InteractiveMap, WeatherWidget, BookingModal, StarRating, Toast
        └── pages/               # HomePage, DestinationsPage, DestinationDetailPage, HomestaysPage, GuidesPage, PackagesPage, FoodPage, GalleryPage, MapWeatherPage, LoginPage, RegisterPage, UserDashboard, AdminDashboard
```

---

## Installation & Execution

### 1. MySQL Database
1. Start MySQL Server on `localhost:3306`.
2. Update `spring.datasource.username` / `password` in `backend/src/main/resources/application.properties` if needed.
3. Optional manual import (Spring Boot `DataSeeder` also auto-creates and seeds all tables on startup):
   ```sql
   SOURCE database/schema.sql;
   SOURCE database/seed.sql;
   ```

### 2. Java Spring Boot Backend (Port 8080)
Requires **Java 17+** and **Maven 3.8+**:
```bash
cd backend
mvn spring-boot:run
```
Optional OpenWeatherMap key (`WeatherService` automatically uses live Open-Meteo when unset):
```bash
set OPENWEATHER_API_KEY=your_key_here
mvn spring-boot:run
```

### 3. React + Tailwind CSS Frontend (Port 5173)
Requires **Node.js 18+**:
```bash
cd frontend
npm install
npm run dev
```
Open **http://localhost:5173** in your browser.

---

## Demo Accounts

| Role    | Email                   | Password      |
|---------|-------------------------|---------------|
| Tourist | `aarav@india.in`        | `password123` |
| Admin   | `admin@smartlocal.in`   | `admin123`    |
