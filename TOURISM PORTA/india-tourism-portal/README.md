# Smart Local Tourism Business Portal – India
Stack: React (Vite + Tailwind) · Spring Boot 3 (Java 17) · MySQL 8

## Run
1. MySQL: `mysql -u root -p < database/schema.sql` (creates DB `tourism_portal`, 28 states, 8 UTs, 75 sample places)
2. Backend: set the DB password in `backend/src/main/resources/application.properties`, then `cd backend && mvn spring-boot:run`
   API: `GET /api/places?q=&category=&region=&area=`, `GET /api/places/{id}`, `GET /api/areas`
3. Frontend: `cd frontend && npm install && npm run dev` (http://localhost:5173)
4. Put photos you have rights to in `frontend/public/images/` (file names match `image_url` in the SQL).

## Status
Done: schema, sample data for all states/UTs, places API with region/state/category/search filters, homepage.
Next: auth, reviews, homestays, guides, packages, food, gallery, map, weather, admin.

## Data notes
Coordinates are approximate. Descriptions are placeholders. Entry fees and timings are NULL until verified via the admin module.
