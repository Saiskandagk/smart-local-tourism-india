package com.smartlocal.tourism.controller;

import com.smartlocal.tourism.model.*;
import com.smartlocal.tourism.repository.*;
import com.smartlocal.tourism.service.BookingService;
import com.smartlocal.tourism.service.ReviewService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final DestinationRepository destinationRepository;
    private final StateRepository stateRepository;
    private final UnionTerritoryRepository utRepository;
    private final HomestayRepository homestayRepository;
    private final TourGuideRepository tourGuideRepository;
    private final TravelPackageRepository packageRepository;
    private final RestaurantRepository restaurantRepository;
    private final GalleryPhotoRepository galleryRepository;
    private final UserRepository userRepository;
    private final ReviewService reviewService;
    private final BookingService bookingService;

    public AdminController(DestinationRepository destinationRepository,
                           StateRepository stateRepository,
                           UnionTerritoryRepository utRepository,
                           HomestayRepository homestayRepository,
                           TourGuideRepository tourGuideRepository,
                           TravelPackageRepository packageRepository,
                           RestaurantRepository restaurantRepository,
                           GalleryPhotoRepository galleryRepository,
                           UserRepository userRepository,
                           ReviewService reviewService,
                           BookingService bookingService) {
        this.destinationRepository = destinationRepository;
        this.stateRepository = stateRepository;
        this.utRepository = utRepository;
        this.homestayRepository = homestayRepository;
        this.tourGuideRepository = tourGuideRepository;
        this.packageRepository = packageRepository;
        this.restaurantRepository = restaurantRepository;
        this.galleryRepository = galleryRepository;
        this.userRepository = userRepository;
        this.reviewService = reviewService;
        this.bookingService = bookingService;
    }

    @GetMapping("/stats")
    public Map<String, Long> getDashboardStats() {
        return Map.of(
                "destinations", destinationRepository.count(),
                "states", stateRepository.count(),
                "unionTerritories", utRepository.count(),
                "homestays", homestayRepository.count(),
                "guides", tourGuideRepository.count(),
                "packages", packageRepository.count(),
                "restaurants", restaurantRepository.count(),
                "reviews", (long) reviewService.getAll("latest").size(),
                "bookings", (long) bookingService.getAllBookings().size(),
                "users", userRepository.count()
        );
    }

    // --- Destinations CRUD (including Entry Fees & Opening Timings updates) ---
    @PostMapping("/destinations")
    public Destination createDestination(@RequestBody Destination destination) {
        if (destination.getSlug() == null || destination.getSlug().isBlank()) {
            destination.setSlug(destination.getName().toLowerCase().replaceAll("[^a-z0-9]+", "-"));
        }
        return destinationRepository.save(destination);
    }

    @PutMapping("/destinations/{id}")
    public Destination updateDestination(@PathVariable Long id, @RequestBody Destination payload) {
        payload.setId(id);
        return destinationRepository.save(payload);
    }

    @DeleteMapping("/destinations/{id}")
    public ResponseEntity<Void> deleteDestination(@PathVariable Long id) {
        destinationRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // --- States & Union Territories CRUD ---
    @PostMapping("/states")
    public State createState(@RequestBody State state) {
        return stateRepository.save(state);
    }

    @DeleteMapping("/states/{id}")
    public ResponseEntity<Void> deleteState(@PathVariable Long id) {
        stateRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/union-territories")
    public UnionTerritory createUnionTerritory(@RequestBody UnionTerritory ut) {
        return utRepository.save(ut);
    }

    @DeleteMapping("/union-territories/{id}")
    public ResponseEntity<Void> deleteUnionTerritory(@PathVariable Long id) {
        utRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // --- Homestays CRUD ---
    @PostMapping("/homestays")
    public Homestay createHomestay(@RequestBody Homestay homestay) {
        return homestayRepository.save(homestay);
    }

    @PutMapping("/homestays/{id}")
    public Homestay updateHomestay(@PathVariable Long id, @RequestBody Homestay payload) {
        payload.setId(id);
        return homestayRepository.save(payload);
    }

    @DeleteMapping("/homestays/{id}")
    public ResponseEntity<Void> deleteHomestay(@PathVariable Long id) {
        homestayRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // --- Tour Guides CRUD ---
    @PostMapping("/guides")
    public TourGuide createGuide(@RequestBody TourGuide guide) {
        return tourGuideRepository.save(guide);
    }

    @PutMapping("/guides/{id}")
    public TourGuide updateGuide(@PathVariable Long id, @RequestBody TourGuide payload) {
        payload.setId(id);
        return tourGuideRepository.save(payload);
    }

    @DeleteMapping("/guides/{id}")
    public ResponseEntity<Void> deleteGuide(@PathVariable Long id) {
        tourGuideRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // --- Travel Packages CRUD ---
    @PostMapping("/packages")
    public TravelPackage createPackage(@RequestBody TravelPackage pkg) {
        return packageRepository.save(pkg);
    }

    @PutMapping("/packages/{id}")
    public TravelPackage updatePackage(@PathVariable Long id, @RequestBody TravelPackage payload) {
        payload.setId(id);
        return packageRepository.save(payload);
    }

    @DeleteMapping("/packages/{id}")
    public ResponseEntity<Void> deletePackage(@PathVariable Long id) {
        packageRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // --- Restaurants CRUD ---
    @PostMapping("/restaurants")
    public Restaurant createRestaurant(@RequestBody Restaurant restaurant) {
        return restaurantRepository.save(restaurant);
    }

    @PutMapping("/restaurants/{id}")
    public Restaurant updateRestaurant(@PathVariable Long id, @RequestBody Restaurant payload) {
        payload.setId(id);
        return restaurantRepository.save(payload);
    }

    @DeleteMapping("/restaurants/{id}")
    public ResponseEntity<Void> deleteRestaurant(@PathVariable Long id) {
        restaurantRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // --- Gallery CRUD ---
    @PostMapping("/gallery")
    public GalleryPhoto addPhoto(@RequestBody GalleryPhoto photo) {
        return galleryRepository.save(photo);
    }

    @DeleteMapping("/gallery/{id}")
    public ResponseEntity<Void> deletePhoto(@PathVariable Long id) {
        galleryRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // --- Reviews Moderation ---
    @GetMapping("/reviews")
    public List<Review> getAllReviews() {
        return reviewService.getAll("latest");
    }

    @DeleteMapping("/reviews/{id}")
    public ResponseEntity<Void> deleteReview(@PathVariable Long id) {
        reviewService.deleteReview(id);
        return ResponseEntity.noContent().build();
    }

    // --- Bookings Management ---
    @GetMapping("/bookings")
    public List<Booking> getAllBookings() {
        return bookingService.getAllBookings();
    }

    @PatchMapping("/bookings/{id}/status")
    public Booking updateBookingStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return bookingService.updateStatus(id, body.getOrDefault("status", "CONFIRMED"));
    }

    // --- User Accounts Management ---
    @GetMapping("/users")
    public List<Map<String, Object>> getAllUsers() {
        return userRepository.findAll().stream()
                .map(u -> Map.<String, Object>of(
                        "id", u.getId(),
                        "fullName", u.getFullName(),
                        "email", u.getEmail(),
                        "phone", u.getPhone() != null ? u.getPhone() : "",
                        "city", u.getCity() != null ? u.getCity() : "",
                        "role", u.getRole(),
                        "active", u.getActive()
                ))
                .toList();
    }

    @PatchMapping("/users/{id}/toggle")
    public ResponseEntity<?> toggleUserActive(@PathVariable Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        user.setActive(!Boolean.TRUE.equals(user.getActive()));
        userRepository.save(user);
        return ResponseEntity.ok(Map.of("id", user.getId(), "active", user.getActive()));
    }
}
