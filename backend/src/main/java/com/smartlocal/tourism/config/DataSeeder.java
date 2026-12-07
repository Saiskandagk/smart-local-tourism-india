package com.smartlocal.tourism.config;

import com.smartlocal.tourism.model.*;
import com.smartlocal.tourism.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.*;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final AdminAccountRepository adminAccountRepository;
    private final StateRepository stateRepository;
    private final UnionTerritoryRepository utRepository;
    private final DestinationRepository destinationRepository;
    private final HomestayRepository homestayRepository;
    private final TourGuideRepository tourGuideRepository;
    private final TravelPackageRepository packageRepository;
    private final RestaurantRepository restaurantRepository;
    private final GalleryPhotoRepository galleryRepository;
    private final ReviewRepository reviewRepository;
    private final BookingRepository bookingRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository,
                      AdminAccountRepository adminAccountRepository,
                      StateRepository stateRepository,
                      UnionTerritoryRepository utRepository,
                      DestinationRepository destinationRepository,
                      HomestayRepository homestayRepository,
                      TourGuideRepository tourGuideRepository,
                      TravelPackageRepository packageRepository,
                      RestaurantRepository restaurantRepository,
                      GalleryPhotoRepository galleryRepository,
                      ReviewRepository reviewRepository,
                      BookingRepository bookingRepository,
                      PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.adminAccountRepository = adminAccountRepository;
        this.stateRepository = stateRepository;
        this.utRepository = utRepository;
        this.destinationRepository = destinationRepository;
        this.homestayRepository = homestayRepository;
        this.tourGuideRepository = tourGuideRepository;
        this.packageRepository = packageRepository;
        this.restaurantRepository = restaurantRepository;
        this.galleryRepository = galleryRepository;
        this.reviewRepository = reviewRepository;
        this.bookingRepository = bookingRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        User tourist = userRepository.findByEmail("aarav@india.in").orElseGet(() -> {
            User u = new User();
            u.setFullName("Aarav Sharma");
            u.setEmail("aarav@india.in");
            u.setPassword(passwordEncoder.encode("password123"));
            u.setPhone("+91 98450 11223");
            u.setCity("Bengaluru");
            u.setRole("USER");
            u.setActive(true);
            return userRepository.save(u);
        });

        User adminUser = userRepository.findByEmail("admin@smartlocal.in").orElseGet(() -> {
            User a = new User();
            a.setFullName("Portal Admin");
            a.setEmail("admin@smartlocal.in");
            a.setPassword(passwordEncoder.encode("admin123"));
            a.setPhone("+91 11 2345 6789");
            a.setCity("New Delhi");
            a.setRole("ADMIN");
            a.setActive(true);
            return userRepository.save(a);
        });

        if (adminAccountRepository.findByUserId(adminUser.getId()).isEmpty()) {
            AdminAccount aa = new AdminAccount();
            aa.setUserId(adminUser.getId());
            aa.setAdminLevel("SUPER_ADMIN");
            aa.setDepartment("All-India Tourism Operations");
            adminAccountRepository.save(aa);
        }

        if (stateRepository.count() == 0) {
            seedStatesAndUTs();
        }
        if (destinationRepository.count() > 0) {
            return;
        }

        Map<String, Long> stateIds = new HashMap<>();
        stateRepository.findAll().forEach(s -> stateIds.put(s.getName(), s.getId()));
        Map<String, Long> utIds = new HashMap<>();
        utRepository.findAll().forEach(u -> utIds.put(u.getName(), u.getId()));

        List<Destination> places = seedDestinations(stateIds, utIds);
        Destination taj = places.get(0);
        Destination mysore = findBySlug(places, "mysore-palace");
        Destination jaipur = findBySlug(places, "jaipur-city-palace");
        Destination munnar = findBySlug(places, "munnar");
        Destination goa = findBySlug(places, "goa-beaches");
        Destination darjeeling = findBySlug(places, "darjeeling");
        Destination varanasi = findBySlug(places, "varanasi-ghats");
        Destination khajuraho = findBySlug(places, "khajuraho-temples");
        Destination tawang = findBySlug(places, "tawang-monastery");

        homestayRepository.saveAll(List.of(
                createStay("Taj Courtyard Heritage Homestay", taj.getId(), "Uttar Pradesh", "Agra", "Taj East Gate Rd, Agra 282001", "Mughal Courtyard Room", 4, 5, 3200, "12:00 PM", "11:00 AM", "Free Wi-Fi,Rooftop Taj View,Home-cooked Breakfast,AC,Parking", "Warm family-run stay 800m from Taj Mahal East Gate.", "+91 98370 11221", "stay@tajcourtyard.in", "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80", 4.8),
                createStay("Kaveri Mist Coffee Estate Stay", mysore.getId(), "Karnataka", "Madikeri, Coorg", "Stuart Hill Estate Rd, Kodagu 571201", "Deluxe Estate Cottage", 4, 6, 3400, "12:00 PM", "11:00 AM", "Free Wi-Fi,Kodava Breakfast,Coffee Walk,Bonfire,Parking", "Family-owned 40-acre Arabica coffee estate in Western Ghats.", "+91 94481 22301", "host@kaverimist.in", "/images/coorg-homestay.jpg", 4.9),
                createStay("Pink City Haveli Homestay", jaipur.getId(), "Rajasthan", "Jaipur", "Bani Park, Jaipur 302016", "Royal Jharokha Suite", 3, 4, 3600, "1:00 PM", "11:00 AM", "Free Wi-Fi,Rajasthani Thali,Courtyard Pool,AC,Heritage Walk", "Restored heritage haveli with traditional frescoes and rooftop dining.", "+91 98290 44551", "haveli@jaipurstay.in", "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80", 4.8),
                createStay("Cardamom Mist Tea Villa", munnar.getId(), "Kerala", "Munnar", "Chithirapuram Tea Valley, Idukki 685565", "Valley View Chalet", 4, 5, 3800, "12:00 PM", "11:00 AM", "Free Wi-Fi,Kerala Breakfast,Tea Garden Walk,Campfire,Hot Water", "Eco-friendly wooden villa overlooking Munnar tea plantations.", "+91 94471 88990", "stay@cardamommist.in", "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1000&q=80", 4.9),
                createStay("Calangute Palm Eco Cottages", goa.getId(), "Goa", "North Goa", "Umta Vaddo, Calangute, Goa 403516", "Beachside Bamboo Cottage", 2, 7, 2900, "1:00 PM", "11:00 AM", "Beach Access,Free Wi-Fi,Goan Breakfast,Scooter Rental,Garden", "Peaceful palm-shaded cottages 5 minutes from North Goa beaches.", "+91 98221 77665", "palm@goacottages.in", "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1000&q=80", 4.7),
                createStay("Himalayan Pine Tea Homestay", darjeeling.getId(), "West Bengal", "Darjeeling", "Observatory Hill Rd, Darjeeling 734101", "Kanchenjunga View Room", 3, 4, 2700, "12:00 PM", "10:30 AM", "Mountain View,Darjeeling Tea,Heater,Free Wi-Fi,Homemade Momos", "Cozy hillside home offering clear morning views of Kanchenjunga.", "+91 98320 55443", "pine@darjeelingstay.in", "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1000&q=80", 4.8)
        ));

        tourGuideRepository.saveAll(List.of(
                createGuide("Raghavendra Kulkarni", mysore.getId(), "Karnataka", "Hampi & Mysuru", "Kannada, English, Hindi, Telugu", 12, "South Indian Temple & Palace Architecture", 1800, "Ministry of Tourism certified historian specializing in Vijayanagara & Wodeyar heritage.", "+91 94488 10203", "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80", 4.9),
                createGuide("Imran Khan", taj.getId(), "Uttar Pradesh", "Agra & Fatehpur Sikri", "Hindi, English, Urdu, French", 14, "Mughal Monuments & Photography Walks", 1700, "Licensed Agra guide offering sunrise Taj Mahal & Agra Fort storytelling tours.", "+91 98371 22334", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80", 4.9),
                createGuide("Padmini Rathore", jaipur.getId(), "Rajasthan", "Jaipur & Udaipur", "Hindi, English, Rajasthani, Spanish", 9, "Rajput Forts, Palaces & Local Crafts", 1600, "Expert in Amer Fort, Hawa Mahal, and Jaipur block-printing artisan walks.", "+91 98291 66778", "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80", 4.8),
                createGuide("Ananya Nair", munnar.getId(), "Kerala", "Munnar & Alleppey", "Malayalam, English, Hindi, Tamil", 8, "Western Ghats Tea Trails & Backwaters", 1500, "Eco-tourism naturalist guiding spice walks, Eravikulam trails, and houseboat tours.", "+91 94472 33445", "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80", 4.9),
                createGuide("Tenzin Dorjee", tawang.getId(), "Arunachal Pradesh", "Tawang & Sikkim", "English, Hindi, Monpa, Nepali", 10, "Himalayan Monasteries & High Passes", 2000, "Experienced North-East mountain guide for Tawang Monastery, Tsomgo Lake, and Ziro.", "+91 94360 99887", "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80", 4.9),
                createGuide("Vikramaditya Tiwari", varanasi.getId(), "Uttar Pradesh", "Varanasi & Khajuraho", "Hindi, English, Sanskrit", 11, "Ganga Aarti, Heritage Ghats & Temples", 1550, "Cultural scholar leading dawn boat tours on the Ganga and Khajuraho temple circuits.", "+91 94152 44332", "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80", 4.8)
        ));

        packageRepository.saveAll(List.of(
                createPackage("Golden Triangle Heritage Explorer", taj.getId(), "Uttar Pradesh", "5 Days / 4 Nights", 5, 14999, "3-Star Heritage Hotels & Havelis", "Delhi Red Fort, Taj Mahal Sunrise, Amer Fort & Hawa Mahal", "Day 1: Delhi Red Fort & India Gate.||Day 2: Agra Taj Mahal & Agra Fort.||Day 3: Fatehpur Sikri to Jaipur.||Day 4: Amer Fort, City Palace & Hawa Mahal.||Day 5: Local bazaars & departure.", "AC Sedan, 4 Nights Stay, Daily Breakfast, Licensed Guide", "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1000&q=80", 15, true, 4.9),
                createPackage("Royal Mysuru, Hampi & Coorg Escape", mysore.getId(), "Karnataka", "4 Days / 3 Nights", 4, 11499, "Coffee Estate Homestay & Heritage Hotel", "Mysore Palace Illumination, Coorg Coffee Hills, Abbey Falls", "Day 1: Mysuru Palace & Chamundi Hill.||Day 2: Drive to Coorg coffee estate.||Day 3: Abbey Falls & Raja's Seat.||Day 4: Dubare Camp & return.", "AC Cab, 3 Nights Homestay, Breakfast, Local Guide", "/images/mysore-palace.jpg", 12, true, 4.9),
                createPackage("Kerala Backwaters & Munnar Mist", munnar.getId(), "Kerala", "4 Days / 3 Nights", 4, 12999, "Tea Valley Villa & Alleppey Houseboat", "Munnar Tea Gardens, Eravikulam, Alleppey Houseboat Cruise", "Day 1: Cochin to Munnar waterfalls.||Day 2: Munnar tea museum & viewpoints.||Day 3: Alleppey backwater houseboat.||Day 4: Departure.", "Private Cab, Houseboat Meals, Villa Stay, Sightseeing", "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80", 10, true, 4.9),
                createPackage("Goa Beaches & Dudhsagar Adventure", goa.getId(), "Goa", "3 Days / 2 Nights", 3, 8499, "Beachside Eco Cottages", "Baga & Palolem Beaches, Dudhsagar Falls Jeep Safari, Old Goa", "Day 1: North Goa beaches & sunset.||Day 2: Dudhsagar Falls & spice farm.||Day 3: Old Goa churches & departure.", "Eco Cottage, Breakfast, Waterfall Jeep Safari, Transfers", "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80", 14, true, 4.8),
                createPackage("Himalayan Darjeeling & Sikkim Lakes", darjeeling.getId(), "West Bengal", "5 Days / 4 Nights", 5, 15999, "Mountain View Homestays", "Tiger Hill Sunrise, Darjeeling Toy Train, Tsomgo Lake, Nathula", "Day 1: Darjeeling Mall Rd.||Day 2: Tiger Hill & Batasia Loop.||Day 3: Gangtok transfer.||Day 4: Tsomgo Lake & Nathula excursion.||Day 5: Departure.", "SUV Transport, 4 Nights Stays, Breakfast, Permits Assistance", "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1000&q=80", 12, true, 4.8),
                createPackage("Central India Temples & Tiger Trail", khajuraho.getId(), "Madhya Pradesh", "4 Days / 3 Nights", 4, 13499, "Jungle Eco Lodge & Heritage Stay", "Khajuraho Temples, Sanchi Stupa, Bandhavgarh Safari", "Day 1: Khajuraho Western Group Temples.||Day 2: Bandhavgarh Jungle Safari.||Day 3: Morning Safari & transfer.||Day 4: Sanchi Stupa & departure.", "Safari Transfers, Eco Lodge, Meals, Park Naturalist", "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=80", 8, true, 4.7)
        ));

        // All 10 requested Indian Local Foods + Regional Classics
        restaurantRepository.saveAll(List.of(
                createRestaurant("Vidyarthi Bhavan Heritage", mysore.getId(), "Karnataka", "Gandhi Bazaar, Bengaluru", "South Indian Classic", "Dosa (Crisp Benne Masala Dosa), Filter Coffee", 220, "₹80 - ₹160", "6:30 AM - 11:30 AM & 2:00 PM - 8:00 PM", "Friday", true, "Iconic 1943 Bengaluru landmark famous across South India for golden butter masala dosa.", "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=1000&q=80", 4.9),
                createRestaurant("Murugan Idli Shop", null, "Tamil Nadu", "Madurai & Chennai", "South Indian Tiffin", "Idli (Soft Mallige Idli), Medu Vada, Jigarthanda", 200, "₹60 - ₹140", "7:00 AM - 10:30 PM", "Open all days", true, "Celebrated across Tamil Nadu for pillowy steamed idlis served with four signature chutneys.", "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80", 4.8),
                createRestaurant("Paradise Heritage Kitchen", null, "Telangana", "Secunderabad, Hyderabad", "Hyderabadi Mughlai", "Biryani (Hyderabadi Dum Biryani), Double Ka Meetha", 750, "₹280 - ₹480", "11:00 AM - 11:00 PM", "Open all days", false, "World-famous slow-cooked saffron basmati dum biryani served with mirchi ka salan.", "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80", 4.8),
                createRestaurant("Das Khaman & Farsan House", null, "Gujarat", "Navrangpura, Ahmedabad", "Gujarati Farsan", "Dhokla (Khaman Dhokla), Khandvi, Jalebi Fafda", 180, "₹50 - ₹140", "7:30 AM - 9:00 PM", "Open all days", true, "Authentic Gujarati snack house serving fluffy steamed dhokla tempered with mustard and curry leaves.", "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1000&q=80", 4.7),
                createRestaurant("Chokhi Dhani Village Kitchen", jaipur.getId(), "Rajasthan", "Tonk Road, Jaipur", "Rajasthani Royal", "Dal Baati Churma, Gatte Ki Sabzi, Ker Sangri", 900, "₹350 - ₹650", "5:00 PM - 11:00 PM", "Open all days", true, "Traditional Rajasthani thali experience featuring ghee-dipped baati, spiced dal, and sweet churma.", "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1000&q=80", 4.8),
                createRestaurant("Kesar Da Dhaba", null, "Punjab", "Chowk Passian, Amritsar", "Punjabi Heritage", "Chole Bhature, Dal Makhani, Amritsari Kulcha, Lassi", 450, "₹140 - ₹280", "12:00 PM - 11:00 PM", "Open all days", true, "100-year-old Amritsar dhaba famed for fluffy bhature, slow-simmered chole, and creamy lassi.", "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=1000&q=80", 4.9),
                createRestaurant("Ashok Vada Pav Center", null, "Maharashtra", "Dadar West, Mumbai", "Maharashtrian Street Food", "Vada Pav (Mumbai Batata Vada Pav), Misal Pav", 120, "₹30 - ₹80", "10:00 AM - 9:30 PM", "Open all days", true, "Legendary Mumbai street-food stall serving crisp spiced potato vadas in soft pav with garlic chutney.", "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1000&q=80", 4.8),
                createRestaurant("Bihari Litti Junction", null, "Bihar", "Fraser Road, Patna", "Bihari Traditional", "Litti Chokha (Charcoal-Roasted Litti & Baingan Chokha)", 220, "₹80 - ₹180", "11:00 AM - 10:00 PM", "Open all days", true, "Authentic sattu-stuffed wheat littis baked over glowing embers, dipped in pure desi ghee.", "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80", 4.7),
                createRestaurant("Kunga Tibetan Kitchen", darjeeling.getId(), "West Bengal", "Gandhi Rd, Darjeeling & Gangtok", "North-East & Himalayan", "Momos (Steamed Himalayan Momos), Thukpa, Tingmo", 350, "₹120 - ₹240", "10:30 AM - 9:00 PM", "Sunday", false, "Beloved Himalayan kitchen serving hand-folded steamed momos with fiery red chili garlic dip.", "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1000&q=80", 4.8),
                createRestaurant("Martin's Corner & Malabar Coast", goa.getId(), "Goa", "Betalbatim, Goa & Kochi", "Coastal Goa & Kerala", "Fish Curry (Goan & Kerala Coconut Fish Curry), Appam", 850, "₹260 - ₹520", "11:30 AM - 10:30 PM", "Open all days", false, "Fresh catch simmered in roasted coconut, kokum, and Malabar spices served with steamed rice.", "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1000&q=80", 4.8)
        ));

        galleryRepository.saveAll(List.of(
                createPhoto("Taj Mahal Dawn Reflection", "Historical Monuments", "Uttar Pradesh", "Agra", taj.getId(), "White marble mausoleum glowing in early morning Yamuna mist.", "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1000&q=80"),
                createPhoto("Illuminated Mysore Palace", "Historical Monuments", "Karnataka", "Mysuru", mysore.getId(), "Royal Wodeyar palace lit with thousands of twilight bulbs.", "/images/mysore-palace.jpg"),
                createPhoto("Palolem & Baga Coastline", "Beaches", "Goa", "North & South Goa", goa.getId(), "Golden Arabian Sea shores lined with swaying coconut palms.", "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80"),
                createPhoto("Munnar Emerald Tea Hills", "Mountains", "Kerala", "Idukki", munnar.getId(), "Rolling Western Ghats ridges carpeted in lush green tea.", "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80"),
                createPhoto("Jog Falls Monsoon Cascade", "Waterfalls", "Karnataka", "Shivamogga", null, "253-metre Sharavathi plunge waterfall amid Malnad rainforest.", "/images/jog-falls.jpg"),
                createPhoto("Meenakshi Gopuram Towers", "Temples", "Tamil Nadu", "Madurai", null, "Intricately sculpted Dravidian temple towers of Madurai.", "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1000&q=80"),
                createPhoto("Kaziranga One-Horned Rhino", "Wildlife", "Assam", "Golaghat", null, "UNESCO floodplain grasslands sheltering Indian rhinoceroses.", "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?auto=format&fit=crop&w=1000&q=80"),
                createPhoto("Varanasi Evening Ganga Aarti", "Local Culture & Festivals", "Uttar Pradesh", "Varanasi", varanasi.getId(), "Sacred brass lamps illuminating Dashashwamedh Ghat at dusk.", "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1000&q=80"),
                createPhoto("Hampi Stone Chariot", "Historical Monuments", "Karnataka", "Vijayanagara", null, "16th-century monolithic chariot in Vittala Temple courtyard.", "/images/hampi-heritage.jpg"),
                createPhoto("Coorg Coffee Estate Mist", "Mountains", "Karnataka", "Kodagu", null, "Morning mist drifting across Kodagu coffee plantations.", "/images/coorg-homestay.jpg")
        ));

        reviewRepository.saveAll(List.of(
                createReview(tourist.getId(), taj.getId(), "Aarav Sharma", 5, "Sunrise at Taj Mahal is Unforgettable", "Booked a local Agra guide through Smart Local and reached the East Gate at 6 AM. Smooth entry and incredible history.", LocalDate.of(2026, 10, 15)),
                createReview(tourist.getId(), mysore.getId(), "Aarav Sharma", 5, "Royal Mysore Illumination & Local Food", "Evening lights at Mysore Palace were breathtaking, followed by crispy Mylari Dosa nearby.", LocalDate.of(2026, 11, 2)),
                createReview(tourist.getId(), munnar.getId(), "Aarav Sharma", 5, "Misty Tea Gardens & Cozy Homestay", "Stayed at Cardamom Mist Villa with live weather tracking before our Eravikulam trek.", LocalDate.of(2026, 11, 18))
        ));

        Booking b = new Booking();
        b.setBookingCode("SLT-IN-2026-1001");
        b.setUserId(tourist.getId());
        b.setBookingType("HOMESTAY");
        b.setReferenceId(1L);
        b.setItemName("Kaveri Mist Coffee Estate Stay");
        b.setCustomerName(tourist.getFullName());
        b.setCustomerEmail(tourist.getEmail());
        b.setCustomerPhone(tourist.getPhone());
        b.setCheckInDate(LocalDate.now().plusDays(12));
        b.setCheckOutDate(LocalDate.now().plusDays(14));
        b.setGuests(2);
        b.setTotalPrice(BigDecimal.valueOf(6800));
        b.setSpecialRequests("Valley view balcony room");
        b.setStatus("CONFIRMED");
        bookingRepository.save(b);
    }

    private Destination findBySlug(List<Destination> list, String slug) {
        return list.stream().filter(d -> d.getSlug().equals(slug)).findFirst().orElse(list.get(0));
    }

    private void seedStatesAndUTs() {
        List<State> states = List.of(
                makeState("Andhra Pradesh", "AP", "South India", "Amaravati", "Essence of Incredible India"),
                makeState("Arunachal Pradesh", "AR", "North-East India", "Itanagar", "Land of the Dawn-Lit Mountains"),
                makeState("Assam", "AS", "North-East India", "Dispur", "Awesome Assam"),
                makeState("Bihar", "BR", "East India", "Patna", "Blissful Bihar"),
                makeState("Chhattisgarh", "CG", "Central India", "Raipur", "Full of Surprises"),
                makeState("Goa", "GA", "West India", "Panaji", "Pearl of the Orient"),
                makeState("Gujarat", "GJ", "West India", "Gandhinagar", "Vibrant Gujarat"),
                makeState("Haryana", "HR", "North India", "Chandigarh", "A Pioneer in Highway Tourism"),
                makeState("Himachal Pradesh", "HP", "North India", "Shimla", "Unforgettable Himachal"),
                makeState("Jharkhand", "JH", "East India", "Ranchi", "Nature's Hidden Jewel"),
                makeState("Karnataka", "KA", "South India", "Bengaluru", "One State, Many Worlds"),
                makeState("Kerala", "KL", "South India", "Thiruvananthapuram", "God's Own Country"),
                makeState("Madhya Pradesh", "MP", "Central India", "Bhopal", "The Heart of Incredible India"),
                makeState("Maharashtra", "MH", "West India", "Mumbai", "Unlimited Maharashtra"),
                makeState("Manipur", "MN", "North-East India", "Imphal", "Jewel of Incredible India"),
                makeState("Meghalaya", "ML", "North-East India", "Shillong", "Halfway to Heaven"),
                makeState("Mizoram", "MZ", "North-East India", "Aizawl", "Mystical Mizoram"),
                makeState("Nagaland", "NL", "North-East India", "Kohima", "Land of Festivals"),
                makeState("Odisha", "OD", "East India", "Bhubaneswar", "India's Best Kept Secret"),
                makeState("Punjab", "PB", "North India", "Chandigarh", "India Begins Here"),
                makeState("Rajasthan", "RJ", "West India", "Jaipur", "Padharo Mhare Desh"),
                makeState("Sikkim", "SK", "North-East India", "Gangtok", "Small but Beautiful"),
                makeState("Tamil Nadu", "TN", "South India", "Chennai", "Enchanting Tamil Nadu"),
                makeState("Telangana", "TS", "South India", "Hyderabad", "It's All in It"),
                makeState("Tripura", "TR", "North-East India", "Agartala", "Visit Agartala & Unakoti"),
                makeState("Uttar Pradesh", "UP", "North India", "Lucknow", "UP Nahi Dekha Toh India Nahi Dekha"),
                makeState("Uttarakhand", "UK", "North India", "Dehradun", "Simply Heaven"),
                makeState("West Bengal", "WB", "East India", "Kolkata", "Experience Bengal")
        );
        stateRepository.saveAll(states);

        List<UnionTerritory> uts = List.of(
                makeUT("Andaman & Nicobar Islands", "AN", "South India", "Sri Vijaya Puram", "Emerald, Blue and You"),
                makeUT("Chandigarh", "CH", "North India", "Chandigarh", "The City Beautiful"),
                makeUT("Dadra & Nagar Haveli and Daman & Diu", "DN", "West India", "Daman", "Coastal Forts & Serenity"),
                makeUT("Delhi", "DL", "North India", "New Delhi", "Dildaar Dilli"),
                makeUT("Jammu & Kashmir", "JK", "North India", "Srinagar / Jammu", "Paradise on Earth"),
                makeUT("Ladakh", "LA", "North India", "Leh", "Land of High Passes"),
                makeUT("Lakshadweep", "LD", "South India", "Kavaratti", "Coral Islands of India"),
                makeUT("Puducherry", "PY", "South India", "Puducherry", "Give Time a Break")
        );
        utRepository.saveAll(uts);
    }

    private List<Destination> seedDestinations(Map<String, Long> sIds, Map<String, Long> uIds) {
        String asiNote = "Sample / Indicative Portal Info — Verify exact ASI or official tourism portal rates before visit.";
        String freeNote = "Free public access — Verify local guidelines or special activity charges on site.";

        List<Destination> list = List.of(
            // NORTH INDIA
            makePlace("Taj Mahal", "taj-mahal", "Agra", "Uttar Pradesh", "STATE", "North India", "Historical Monuments",
                "UNESCO ivory-white marble mausoleum on the Yamuna River, iconic symbol of Mughal artistry.",
                "Built by Emperor Shah Jahan in 1632, the Taj Mahal features symmetrical gardens, pietra dura marble inlay, and breathtaking sunrise views.",
                "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80",
                "Dharmapuri, Forest Colony, Tajganj, Agra, Uttar Pradesh 282001", 27.1751, 78.0421,
                "Verify on ASI Portal (Sample: ₹50 + ₹200 mausoleum)", "Free under 15 yrs (Sample)", "Verify on ASI Portal (Sample: ₹1,100 + ₹200)",
                "30 mins before Sunrise", "30 mins before Sunset", "Closed on Fridays", asiNote, "October – March", true, sIds.get("Uttar Pradesh"), null),
            makePlace("Varanasi Ghats", "varanasi-ghats", "Varanasi", "Uttar Pradesh", "STATE", "North India", "Temples",
                "Sacred riverside steps along the Ganga renowned for dawn boat rides and evening Ganga Aarti.",
                "Varanasi's 84 ghats, led by Dashashwamedh and Assi Ghat, offer one of the world's oldest living cultural and spiritual landscapes.",
                "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80",
                "Dashashwamedh Ghat Rd, Varanasi, Uttar Pradesh 221001", 25.3069, 83.0104,
                "Free Public Access", "Free Public Access", "Free Public Access",
                "Open 24 Hours", "Aarti ~6:30 PM", "Open all days", freeNote, "October – March", true, sIds.get("Uttar Pradesh"), null),
            makePlace("Red Fort (Lal Qila)", "red-fort-delhi", "New Delhi", "Delhi", "UNION_TERRITORY", "North India", "Historical Monuments",
                "17th-century Mughal red sandstone fortress and UNESCO World Heritage monument in Old Delhi.",
                "Constructed by Shah Jahan in 1648, Red Fort houses the Diwan-i-Aam, Diwan-i-Khas, Moti Masjid, and Independence Day ramparts.",
                "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80",
                "Netaji Subhash Marg, Chandni Chowk, New Delhi 110006", 28.6562, 77.2410,
                "Verify on ASI Portal (Sample)", "Free under 15 yrs (Sample)", "Verify on ASI Portal (Sample)",
                "9:30 AM", "4:30 PM", "Closed on Mondays", asiNote, "October – March", true, null, uIds.get("Delhi")),
            makePlace("India Gate", "india-gate-delhi", "New Delhi", "Delhi", "UNION_TERRITORY", "North India", "Historical Monuments",
                "Iconic 42-metre sandstone war memorial arch along Kartavya Path in the heart of New Delhi.",
                "Designed by Sir Edwin Lutyens, India Gate is surrounded by lush lawns and illuminated fountains every evening.",
                "https://images.unsplash.com/photo-1597040663342-45b6af3d91a5?auto=format&fit=crop&w=1200&q=80",
                "Kartavya Path, India Gate, New Delhi 110001", 28.6129, 77.2295,
                "Free Public Access", "Free Public Access", "Free Public Access",
                "Open 24 Hours", "Open 24 Hours", "Open all days", freeNote, "October – March", true, null, uIds.get("Delhi")),
            makePlace("Jaipur City Palace", "jaipur-city-palace", "Jaipur", "Rajasthan", "STATE", "North India", "Historical Monuments",
                "Royal courtyard complex of Jaipur's Maharajas blending Rajput and Mughal architecture.",
                "Located in the Pink City, City Palace features Chandra Mahal, Mubarak Mahal textile museum, and ornate Peacock Gate.",
                "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
                "Tulsi Marg, Gangori Bazaar, J.D.A. Market, Jaipur, Rajasthan 302002", 26.9258, 75.8237,
                "Verify on City Palace Portal (Sample)", "Verify on Portal (Sample)", "Verify on Portal (Sample)",
                "9:30 AM", "5:00 PM", "Open all days", asiNote, "October – March", true, sIds.get("Rajasthan"), null),
            makePlace("Hawa Mahal", "hawa-mahal", "Jaipur", "Rajasthan", "STATE", "North India", "Historical Monuments",
                "Five-storey pink sandstone Palace of Winds with 953 delicately latticed jharokha windows.",
                "Built in 1799 by Maharaja Sawai Pratap Singh, Hawa Mahal's honeycomb facade allowed cool breezes and royal street views.",
                "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80",
                "Hawa Mahal Rd, Badi Choupad, Jaipur, Rajasthan 302002", 26.9239, 75.8267,
                "Verify on Rajasthan Tourism Portal (Sample)", "Verify on Portal (Sample)", "Verify on Portal (Sample)",
                "9:00 AM", "4:30 PM", "Open all days", asiNote, "October – March", true, sIds.get("Rajasthan"), null),
            makePlace("Amer Fort", "amer-fort", "Jaipur", "Rajasthan", "STATE", "North India", "Historical Monuments",
                "Hilltop Rajput fortress-palace famous for Sheesh Mahal mirror hall and Maota Lake views.",
                "Built of pale yellow and pink sandstone, Amer Fort combines rugged defensive ramparts with opulent marble courtyards.",
                "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80",
                "Devisinghpura, Amer, Jaipur, Rajasthan 302001", 26.9855, 75.8513,
                "Verify on Rajasthan Tourism Portal (Sample)", "Verify on Portal (Sample)", "Verify on Portal (Sample)",
                "8:00 AM", "5:30 PM", "Open all days", asiNote, "October – March", false, sIds.get("Rajasthan"), null),
            makePlace("Golden Temple (Harmandir Sahib)", "golden-temple", "Amritsar", "Punjab", "STATE", "North India", "Temples",
                "Holiest Sikh shrine gilded in pure gold, surrounded by the serene Amrit Sarovar pool.",
                "Open to visitors of every faith, Golden Temple serves free community meals (Langar) to tens of thousands daily.",
                "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1200&q=80",
                "Golden Temple Rd, Atta Mandi, Katra Ahluwalia, Amritsar, Punjab 143006", 31.6200, 74.8765,
                "Free Entry", "Free Entry", "Free Entry",
                "Open 24 Hours", "Open 24 Hours", "Open all days", "Head covering required; free shoe & cloak service available.", "October – March", true, sIds.get("Punjab"), null),
            makePlace("Dal Lake", "dal-lake-srinagar", "Srinagar", "Jammu & Kashmir", "UNION_TERRITORY", "North India", "Mountains",
                "Iconic Himalayan urban lake famed for wooden houseboats, shikara rides, and floating gardens.",
                "Framed by snow-dusted Pir Panjal peaks, Dal Lake is the cultural heart of Srinagar with Mughal gardens along its shore.",
                "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80",
                "Boulevard Rd, Srinagar, Jammu & Kashmir 190001", 34.1106, 74.8683,
                "Free Public Access (Shikara rides priced locally)", "Free Public Access", "Free Public Access",
                "6:00 AM", "9:00 PM", "Open all days", freeNote, "April – October", true, null, uIds.get("Jammu & Kashmir")),
            makePlace("Gulmarg", "gulmarg", "Baramulla", "Jammu & Kashmir", "UNION_TERRITORY", "North India", "Mountains",
                "Meadow of Flowers and premier ski & Gondola cable-car destination in the Pir Panjal range.",
                "Gulmarg transforms from wildflower meadows in summer to powdery snow slopes in winter, featuring one of the world's highest gondolas.",
                "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
                "Gulmarg, Baramulla District, Jammu & Kashmir 193403", 34.0484, 74.3805,
                "Free Meadow Access (Gondola tickets separate)", "Free Meadow Access", "Free Meadow Access",
                "8:30 AM (Gondola)", "5:00 PM (Gondola)", "Open all days (Weather dependent)", "Book Gulmarg Gondola tickets online via J&K Cable Car portal.", "Dec – Mar / May – Sep", false, null, uIds.get("Jammu & Kashmir")),
            makePlace("Manali", "manali", "Kullu", "Himachal Pradesh", "STATE", "North India", "Mountains",
                "High-altitude Beas River valley town surrounded by deodar forests, Solang Valley, and Rohtang.",
                "Manali offers Hadimba Devi Temple, Old Manali cafes, Solang Valley adventure sports, and gateway access to Atal Tunnel.",
                "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
                "Manali, Kullu District, Himachal Pradesh 175131", 32.2432, 77.1892,
                "Free Town Access (Monument fees vary)", "Free Town Access", "Free Town Access",
                "Open 24 Hours", "Open 24 Hours", "Open all days", freeNote, "March – June / Dec – Feb", true, sIds.get("Himachal Pradesh"), null),
            makePlace("Shimla", "shimla", "Shimla", "Himachal Pradesh", "STATE", "North India", "Mountains",
                "Historic Himalayan hill station known for The Ridge, Mall Road, Jakhoo Temple, and Toy Train.",
                "Once the summer capital of British India, Shimla charms visitors with colonial architecture and Kalka-Shimla heritage railway.",
                "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=1200&q=80",
                "The Ridge, Mall Rd, Shimla, Himachal Pradesh 171001", 31.1048, 77.1734,
                "Free Public Access", "Free Public Access", "Free Public Access",
                "Open 24 Hours", "Open 24 Hours", "Open all days", freeNote, "March – June / Oct – Jan", false, sIds.get("Himachal Pradesh"), null),
            makePlace("Rishikesh", "rishikesh", "Dehradun", "Uttarakhand", "STATE", "North India", "Mountains",
                "Yoga Capital of the World on the emerald Ganga foothills, famed for suspension bridges and rafting.",
                "Explore Laxman Jhula, Parmarth Niketan Ganga Aarti, Beatles Ashram, and white-water river rafting.",
                "https://images.unsplash.com/photo-1591018653367-9c01498b3320?auto=format&fit=crop&w=1200&q=80",
                "Tapovan & Ram Jhula, Rishikesh, Uttarakhand 249192", 30.0869, 78.2676,
                "Free Public Access", "Free Public Access", "Free Public Access",
                "Open 24 Hours", "Aarti ~6:00 PM", "Open all days", freeNote, "September – April", true, sIds.get("Uttarakhand"), null),
            makePlace("Haridwar (Har Ki Pauri)", "haridwar", "Haridwar", "Uttarakhand", "STATE", "North India", "Temples",
                "Sacred gateway to the Himalayas where the Ganga enters the plains, famous for evening Aarti.",
                "Pilgrims gather at Har Ki Pauri ghat for dusk prayers and visit Mansa Devi and Chandi Devi hilltop temples.",
                "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80",
                "Har Ki Pauri, Haridwar, Uttarakhand 249401", 29.9457, 78.1642,
                "Free Public Access", "Free Public Access", "Free Public Access",
                "Open 24 Hours", "Aarti ~6:00 PM", "Open all days", freeNote, "October – April", false, sIds.get("Uttarakhand"), null),
            makePlace("Nainital", "nainital", "Nainital", "Uttarakhand", "STATE", "North India", "Mountains",
                "Crescent-shaped Naini Lake surrounded by Kumaon peaks, Mall Road, and Naina Devi Temple.",
                "Enjoy yachting on Naini Lake, cable car rides to Snow View Point, and peaceful forest walks.",
                "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
                "Mallital, Nainital, Uttarakhand 263001", 29.3919, 79.4542,
                "Free Lake Promenade (Boating priced locally)", "Free Access", "Free Access",
                "6:00 AM (Boating)", "6:00 PM (Boating)", "Open all days", freeNote, "March – June / Oct – Dec", false, sIds.get("Uttarakhand"), null),

            // SOUTH INDIA
            makePlace("Mysore Palace (Amba Vilas)", "mysore-palace", "Mysuru", "Karnataka", "STATE", "South India", "Historical Monuments",
                "Indo-Saracenic royal palace of the Wodeyars illuminated by 97,000 bulbs on Sunday evenings.",
                "Explore carved teakwood Durbar Hall, stained glass Kalyana Mantapa, royal armoury, and manicured gardens.",
                "/images/mysore-palace.jpg",
                "Sayyaji Rao Rd, Mysuru, Karnataka 570001", 12.3052, 76.6552,
                "Verify on Mysore Palace Portal (Sample)", "Verify on Portal (Sample)", "Verify on Portal (Sample)",
                "10:00 AM", "5:30 PM", "Open all days (Illumination Sun & Holidays)", asiNote, "October – March", true, sIds.get("Karnataka"), null),
            makePlace("Hampi Heritage Ruins", "hampi-ruins", "Vijayanagara", "Karnataka", "STATE", "South India", "Historical Monuments",
                "UNESCO World Heritage capital of the Vijayanagara Empire amid surreal granite boulders.",
                "Home to the iconic Stone Chariot at Vittala Temple, Virupaksha Temple, and Tungabhadra coracle rides.",
                "/images/hampi-heritage.jpg",
                "Hampi, Vijayanagara District, Karnataka 583239", 15.3350, 76.4600,
                "Verify on ASI Portal (Sample)", "Free under 15 yrs (Sample)", "Verify on ASI Portal (Sample)",
                "6:00 AM", "6:00 PM", "Open all days", asiNote, "November – February", true, sIds.get("Karnataka"), null),
            makePlace("Coorg (Kodagu)", "coorg-madikeri", "Madikeri", "Karnataka", "STATE", "South India", "Mountains",
                "Misty coffee-scented hills of the Western Ghats, Abbey Falls, Dubare, and Raja's Seat.",
                "Known as the Scotland of India, Coorg offers lush Arabica estates, waterfalls, and warm Kodava hospitality.",
                "/images/coorg-homestay.jpg",
                "Stuart Hill, Madikeri, Kodagu, Karnataka 571201", 12.4184, 75.7397,
                "Free / Nominal Park Fee (Sample)", "Free / Nominal (Sample)", "Nominal Fee (Sample)",
                "5:30 AM", "7:30 PM", "Open all days", freeNote, "September – May", true, sIds.get("Karnataka"), null),
            makePlace("Ooty (Udhagamandalam)", "ooty", "Nilgiris", "Tamil Nadu", "STATE", "South India", "Mountains",
                "Queen of Nilgiri Hills famed for Botanical Gardens, Ooty Lake, Doddabetta Peak, and Toy Train.",
                "Ride the UNESCO Nilgiri Mountain Railway through eucalyptus valleys and mist-covered tea plantations.",
                "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80",
                "Ooty, The Nilgiris, Tamil Nadu 643001", 11.4102, 76.6950,
                "Varies by Garden/Lake (Sample)", "Varies by Spot (Sample)", "Varies by Spot (Sample)",
                "9:00 AM (Gardens)", "6:00 PM (Gardens)", "Open all days", freeNote, "October – June", true, sIds.get("Tamil Nadu"), null),
            makePlace("Kodaikanal", "kodaikanal", "Dindigul", "Tamil Nadu", "STATE", "South India", "Mountains",
                "Princess of Hill Stations nestled in the Palani Hills with Kodai Lake, Coaker's Walk, and Pine Forest.",
                "Famous for star-shaped Kodaikanal Lake, Pillar Rocks, and rare Kurinji blossoms.",
                "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
                "Kodaikanal, Dindigul District, Tamil Nadu 624101", 10.2381, 77.4892,
                "Free Town Access (Park fees vary)", "Free Town Access", "Free Town Access",
                "7:00 AM", "6:00 PM", "Open all days", freeNote, "September – May", false, sIds.get("Tamil Nadu"), null),
            makePlace("Meenakshi Amman Temple", "meenakshi-temple", "Madurai", "Tamil Nadu", "STATE", "South India", "Temples",
                "Historic Dravidian temple complex with 14 towering colourful gopurams and Hall of Thousand Pillars.",
                "Dedicated to Goddess Meenakshi and Lord Sundareswarar, a masterpiece of Tamil architecture.",
                "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
                "Madurai Main, Madurai, Tamil Nadu 625001", 9.9195, 78.1193,
                "Free Darshan (Museum / Special Darshan varies)", "Free Darshan", "Verify at Temple Counter",
                "5:00 AM – 12:30 PM", "4:00 PM – 9:30 PM", "Open all days", "Modest dress code; mobile phones & cameras restricted inside.", "October – March", true, sIds.get("Tamil Nadu"), null),
            makePlace("Marina Beach", "marina-beach", "Chennai", "Tamil Nadu", "STATE", "South India", "Beaches",
                "India's longest urban sandy beach stretching 13 km along the Bay of Bengal in Chennai.",
                "Popular for sunrise walks, lighthouse views, historic statues, and evening coastal snacks.",
                "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
                "Kamarajar Salai, Triplicane, Chennai, Tamil Nadu 600005", 13.0500, 80.2824,
                "Free Public Access", "Free Public Access", "Free Public Access",
                "Open 24 Hours", "Open 24 Hours", "Open all days", freeNote, "November – February", false, sIds.get("Tamil Nadu"), null),
            makePlace("Munnar", "munnar", "Idukki", "Kerala", "STATE", "South India", "Mountains",
                "Emerald tea-plantation hill town at the confluence of three mountain streams in Kerala.",
                "Visit Eravikulam National Park, Mattupetty Dam, Top Station, and Tata Tea Museum.",
                "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
                "Munnar, Idukki District, Kerala 685612", 10.0889, 77.0595,
                "Free Valley Access (Park tickets separate)", "Free Access", "Park tickets separate",
                "8:00 AM (Parks)", "5:00 PM (Parks)", "Open all days", freeNote, "September – May", true, sIds.get("Kerala"), null),
            makePlace("Alleppey Backwaters", "alleppey-backwaters", "Alappuzha", "Kerala", "STATE", "South India", "Beaches",
                "Venice of the East — tranquil palm-fringed canals, lagoons, and traditional kettuvallam houseboats.",
                "Cruise past paddy fields, village churches, and coconut groves on a traditional Kerala houseboat.",
                "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80",
                "Finishing Point, Alappuzha, Kerala 688013", 9.4981, 76.3388,
                "Free Canal Access (Houseboat packages vary)", "Free Access", "Free Access",
                "6:00 AM", "6:00 PM (Cruising)", "Open all days", freeNote, "October – March", true, sIds.get("Kerala"), null),
            makePlace("Wayanad", "wayanad", "Kalpetta", "Kerala", "STATE", "South India", "Wildlife",
                "Misty Western Ghats plateau of Chembra Peak, Edakkal prehistoric caves, and Wayanad wildlife.",
                "Rich in spice plantations, waterfalls like Soochipara, and ancient Neolithic rock carvings.",
                "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
                "Kalpetta, Wayanad District, Kerala 673121", 11.6854, 76.1320,
                "Varies by Reserve/Cave (Sample)", "Varies by Spot", "Varies by Spot",
                "9:00 AM (Edakkal)", "4:00 PM (Edakkal)", "Edakkal Caves closed Mondays", freeNote, "October – May", false, sIds.get("Kerala"), null),
            makePlace("Charminar", "charminar-hyderabad", "Hyderabad", "Telangana", "STATE", "South India", "Historical Monuments",
                "1591 Qutb Shahi four-minaret monument standing at the heart of Hyderabad's Old City bazaars.",
                "Surrounded by Laad Bazaar bangle stalls and Irani chai cafes, Charminar is Hyderabad's signature landmark.",
                "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80",
                "Charminar Rd, Ghansi Bazaar, Hyderabad, Telangana 500002", 17.3616, 78.4747,
                "Verify on ASI Portal (Sample)", "Free under 15 yrs (Sample)", "Verify on ASI Portal (Sample)",
                "9:30 AM", "5:30 PM", "Open all days", asiNote, "October – March", true, sIds.get("Telangana"), null),
            makePlace("Ramoji Film City", "ramoji-film-city", "Hyderabad", "Telangana", "STATE", "South India", "Local Culture & Festivals",
                "World's largest integrated film studio complex featuring themed gardens, film sets, and live shows.",
                "Full-day entertainment destination with Eureka, Bahubali sets, bird park, and stunt shows.",
                "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80",
                "Anaspur Village, Hayathnagar Mandal, Hyderabad, Telangana 501512", 17.2543, 78.6808,
                "Verify on Official Ramoji Portal", "Verify on Official Portal", "Verify on Official Portal",
                "9:00 AM", "5:30 PM", "Open all days", "Check official Ramoji Film City website for studio tour combos.", "October – March", false, sIds.get("Telangana"), null),
            makePlace("Tirupati Temple (Tirumala)", "tirupati-temple", "Tirupati", "Andhra Pradesh", "STATE", "South India", "Temples",
                "Revered hilltop Sri Venkateswara Swamy Temple nestled in the Seven Hills of Tirumala.",
                "One of the most visited pilgrimage centres in the world, renowned for Dravidian architecture and laddoo prasadam.",
                "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
                "Tirumala Hills, Tirupati, Andhra Pradesh 517504", 13.6833, 79.3472,
                "Free Sarva Darshan (Special Entry on TTD Portal)", "Free for children", "TTD Portal",
                "3:00 AM", "11:30 PM", "Open all days", "Book Tirumala Tirupati Devasthanams (TTD) darshan slots online in advance.", "September – March", true, sIds.get("Andhra Pradesh"), null),
            makePlace("Araku Valley", "araku-valley", "Visakhapatnam", "Andhra Pradesh", "STATE", "South India", "Mountains",
                "Scenic Eastern Ghats valley famous for tribal organic coffee, Borra Caves, and Katiki Waterfalls.",
                "Reached via a dramatic 58-tunnel train route from Visakhapatnam through misty valleys.",
                "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
                "Araku Valley, Alluri Sitharama Raju District, Andhra Pradesh 531149", 18.3273, 82.8775,
                "Free Valley Access (Borra Caves fee varies)", "Free Access", "Varies at Caves",
                "Open 24 Hours", "Caves: 10 AM – 5 PM", "Open all days", freeNote, "October – March", false, sIds.get("Andhra Pradesh"), null),

            // EAST INDIA
            makePlace("Victoria Memorial", "victoria-memorial", "Kolkata", "West Bengal", "STATE", "East India", "Historical Monuments",
                "Grand white Makrana marble museum and landscaped gardens in the heart of Kolkata.",
                "Built between 1906 and 1921, Victoria Memorial houses 25 galleries of Indian history and art.",
                "https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=1200&q=80",
                "Victoria Memorial Hall, 1 Queens Way, Maidan, Kolkata 700071", 22.5448, 88.3426,
                "Verify on Victoria Memorial Portal (Sample)", "Verify on Portal", "Verify on Portal",
                "10:00 AM (Museum)", "6:00 PM (Museum)", "Museum closed Mondays", asiNote, "October – March", true, sIds.get("West Bengal"), null),
            makePlace("Howrah Bridge", "howrah-bridge", "Kolkata", "West Bengal", "STATE", "East India", "Historical Monuments",
                "Iconic cantilever steel bridge spanning the Hooghly River connecting Kolkata and Howrah.",
                "Officially Rabindra Setu, this engineering marvel carries over 100,000 vehicles and pedestrians daily.",
                "https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=1200&q=80",
                "Hooghly River, Kolkata, West Bengal 700001", 22.5851, 88.3468,
                "Free Public Access", "Free Public Access", "Free Public Access",
                "Open 24 Hours", "Open 24 Hours", "Open all days", freeNote, "October – March", false, sIds.get("West Bengal"), null),
            makePlace("Darjeeling", "darjeeling", "Darjeeling", "West Bengal", "STATE", "East India", "Mountains",
                "Himalayan tea town famous for Tiger Hill Kanchenjunga sunrises and UNESCO Toy Train.",
                "Explore Batasia Loop, Happy Valley Tea Estate, Padmaja Naidu Zoo, and Mall Road.",
                "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
                "Chowrasta Mall Rd, Darjeeling, West Bengal 734101", 27.0410, 88.2663,
                "Free Town Access (Toy Train / Zoo separate)", "Free Access", "Separate",
                "Open 24 Hours", "Open 24 Hours", "Open all days", freeNote, "March – May / Oct – Dec", true, sIds.get("West Bengal"), null),
            makePlace("Sundarbans National Park", "sundarbans", "South 24 Parganas", "West Bengal", "STATE", "East India", "Wildlife",
                "World's largest tidal mangrove forest and UNESCO Biosphere Reserve, home of the Royal Bengal Tiger.",
                "Navigate tranquil mangrove creeks by boat from Godkhali or Sajnekhali watchtowers.",
                "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?auto=format&fit=crop&w=1200&q=80",
                "Gosaba, South 24 Parganas, West Bengal 743370", 21.9497, 89.1833,
                "Forest Permit Required (Verify WB Forest Portal)", "Verify on Portal", "Verify on Portal",
                "7:00 AM", "5:00 PM", "Closed during peak monsoon", "Boat & forest entry permits issued at Sajnekhali / Godkhali.", "November – March", false, sIds.get("West Bengal"), null),
            makePlace("Konark Sun Temple", "konark-sun-temple", "Konark", "Odisha", "STATE", "East India", "Historical Monuments",
                "13th-century UNESCO temple shaped like a colossal stone chariot of Sun God Surya with 24 carved wheels.",
                "Built by King Narasimhadeva I, Konark Sun Temple is a pinnacle of Kalinga stone architecture.",
                "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80",
                "Konark, Puri District, Odisha 752111", 19.8876, 86.0945,
                "Verify on ASI Portal (Sample)", "Free under 15 yrs (Sample)", "Verify on ASI Portal (Sample)",
                "6:00 AM", "8:00 PM", "Open all days", asiNote, "October – March", true, sIds.get("Odisha"), null),
            makePlace("Jagannath Temple, Puri", "jagannath-temple-puri", "Puri", "Odisha", "STATE", "East India", "Temples",
                "Sacred Char Dham temple famed for its towering spire, Mahaprasad, and annual Rath Yatra festival.",
                "Dating to the 12th century, Jagannath Temple stands near Puri's Golden Beach.",
                "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
                "Grand Rd, Puri, Odisha 752001", 19.8048, 85.8180,
                "Free Entry", "Free Entry", "Check Temple Entry Guidelines",
                "5:30 AM", "11:00 PM", "Open all days", "Check official Shree Jagannath Temple Administration guidelines.", "October – March", false, sIds.get("Odisha"), null),
            makePlace("Chilika Lake", "chilika-lake", "Barkul", "Odisha", "STATE", "East India", "Wildlife",
                "Asia's largest brackish-water lagoon, sanctuary for Irrawaddy dolphins and winter migratory birds.",
                "Take boat excursions from Satapada or Barkul to Nalabana Bird Sanctuary and Kalijai Island.",
                "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
                "Barkul / Satapada, Odisha 752030", 19.7131, 85.3183,
                "Free Shoreline (Boat rates regulated locally)", "Free Shoreline", "Free Shoreline",
                "6:00 AM", "6:00 PM", "Open all days", freeNote, "November – February", false, sIds.get("Odisha"), null),
            makePlace("Kaziranga National Park", "kaziranga", "Golaghat", "Assam", "STATE", "East India", "Wildlife",
                "UNESCO World Heritage park sheltering two-thirds of the world's great Indian one-horned rhinoceroses.",
                "Explore Kohora, Bagori, and Agaratoli ranges by jeep or elephant safari.",
                "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?auto=format&fit=crop&w=1200&q=80",
                "Kohora, Bokakhat, Golaghat, Assam 785609", 26.5775, 93.1711,
                "Verify on Assam Forest Portal", "Verify on Portal", "Verify on Portal",
                "5:30 AM (Safari)", "4:30 PM (Safari)", "Closed May – October (Monsoon)", "Jeep & elephant safaris require advance forest permit.", "November – April", true, sIds.get("Assam"), null),
            makePlace("Shillong", "shillong", "Shillong", "Meghalaya", "STATE", "East India", "Mountains",
                "Scotland of the East — pine-covered Khasi Hills, Umiam Lake, Elephant Falls, and Ward's Lake.",
                "Vibrant music capital of North-East India with misty viewpoints and Khasi markets.",
                "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
                "Police Bazar & Ward's Lake, Shillong, Meghalaya 793001", 25.5788, 91.8933,
                "Free Town Access (Park fees nominal)", "Free Access", "Nominal",
                "Open 24 Hours", "Parks close ~5:30 PM", "Open all days", freeNote, "September – May", true, sIds.get("Meghalaya"), null),
            makePlace("Cherrapunji (Sohra)", "cherrapunji", "Sohra", "Meghalaya", "STATE", "East India", "Waterfalls",
                "Land of Nohkalikai Falls, Double-Decker Living Root Bridges, and dramatic misty canyons.",
                "Trek down to Nongriat Living Root Bridge and witness Seven Sisters & Nohkalikai waterfalls.",
                "/images/jog-falls.jpg",
                "Sohra (Cherrapunji), East Khasi Hills, Meghalaya 793108", 25.2702, 91.7323,
                "Nominal Local Eco-Fee", "Nominal", "Nominal",
                "6:00 AM", "5:30 PM", "Open all days", freeNote, "October – May", true, sIds.get("Meghalaya"), null),

            // WEST INDIA
            makePlace("Gateway of India", "gateway-of-india", "Mumbai", "Maharashtra", "STATE", "West India", "Historical Monuments",
                "26-metre basalt triumphal arch overlooking Mumbai Harbour and the Arabian Sea.",
                "Built in 1924 at Apollo Bunder, Gateway of India is the departure point for Elephanta Caves ferries.",
                "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80",
                "Apollo Bandar, Colaba, Mumbai, Maharashtra 400001", 18.9220, 72.8347,
                "Free Public Access", "Free Public Access", "Free Public Access",
                "Open 24 Hours", "Open 24 Hours", "Open all days", freeNote, "October – March", true, sIds.get("Maharashtra"), null),
            makePlace("Marine Drive", "marine-drive-mumbai", "Mumbai", "Maharashtra", "STATE", "West India", "Beaches",
                "3.6-km C-shaped Arabian Sea promenade known as the Queen's Necklace when lit at night.",
                "Iconic Art Deco seafront boulevard stretching from Nariman Point to Girgaon Chowpatty.",
                "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=1200&q=80",
                "Marine Drive, Churchgate, Mumbai, Maharashtra 400020", 18.9432, 72.8235,
                "Free Public Access", "Free Public Access", "Free Public Access",
                "Open 24 Hours", "Open 24 Hours", "Open all days", freeNote, "October – March", false, sIds.get("Maharashtra"), null),
            makePlace("Ajanta Caves", "ajanta-caves", "Chhatrapati Sambhajinagar", "Maharashtra", "STATE", "West India", "Historical Monuments",
                "30 UNESCO rock-cut Buddhist cave monuments dating from 2nd century BCE with famed frescoes.",
                "Carved into a horseshoe-shaped Waghora River gorge showcasing ancient Indian painting and sculpture.",
                "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80",
                "Ajanta, Chhatrapati Sambhajinagar, Maharashtra 431117", 20.5519, 75.7033,
                "Verify on ASI Portal (Sample)", "Free under 15 yrs (Sample)", "Verify on ASI Portal (Sample)",
                "9:00 AM", "5:00 PM", "Closed on Mondays", asiNote, "October – March", false, sIds.get("Maharashtra"), null),
            makePlace("Ellora Caves", "ellora-caves", "Chhatrapati Sambhajinagar", "Maharashtra", "STATE", "West India", "Historical Monuments",
                "UNESCO complex of 34 Buddhist, Hindu, and Jain rock-cut temples led by monolithic Kailasa Temple.",
                "Carved top-down from a single basalt cliff in Cave 16, Ellora is one of the world's greatest rock-cut marvels.",
                "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80",
                "Ellora Cave Rd, Verul, Maharashtra 431102", 20.0268, 75.1771,
                "Verify on ASI Portal (Sample)", "Free under 15 yrs (Sample)", "Verify on ASI Portal (Sample)",
                "6:00 AM", "6:00 PM", "Closed on Tuesdays", asiNote, "October – March", true, sIds.get("Maharashtra"), null),
            makePlace("Mahabaleshwar", "mahabaleshwar", "Satara", "Maharashtra", "STATE", "West India", "Mountains",
                "Sahyadri hill station famous for Venna Lake, Arthur's Seat, Pratapgad Fort, and strawberry farms.",
                "Lush evergreen plateaus offering sweeping views of Krishna Valley and Western Ghats cliffs.",
                "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
                "Mahabaleshwar, Satara District, Maharashtra 412806", 17.9307, 73.6477,
                "Free Town Access", "Free Town Access", "Free Town Access",
                "Open 24 Hours", "Open 24 Hours", "Open all days", freeNote, "October – June", false, sIds.get("Maharashtra"), null),
            makePlace("Statue of Unity", "statue-of-unity", "Kevadia", "Gujarat", "STATE", "West India", "Historical Monuments",
                "World's tallest statue (182 m) dedicated to Sardar Vallabhbhai Patel beside the Narmada River.",
                "Includes a viewing gallery at 153 metres, Valley of Flowers, laser projection show, and Sardar Sarovar Dam.",
                "https://images.unsplash.com/photo-1609947017136-9daf32a5eb16?auto=format&fit=crop&w=1200&q=80",
                "Sardar Sarovar Dam, Ekta Nagar (Kevadia), Gujarat 393151", 21.8380, 73.7191,
                "Verify on Official SOU Portal", "Verify on Official Portal", "Verify on Official Portal",
                "8:00 AM", "6:00 PM", "Closed on Mondays", "Book viewing gallery slots online at soutickets.in.", "October – March", true, sIds.get("Gujarat"), null),
            makePlace("Rann of Kutch", "rann-of-kutch", "Bhuj", "Gujarat", "STATE", "West India", "Local Culture & Festivals",
                "Vast surreal white salt desert in Gujarat hosting the vibrant Rann Utsav cultural festival.",
                "Experience moonlit salt flats, Kutchi embroidery villages, Dhordo tent city, and Kala Dungar.",
                "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80",
                "Dhordo, Great Rann of Kutch, Gujarat 370510", 23.8339, 69.5327,
                "Rann Entry Permit Required", "Verify Permit Fee", "Verify Permit Fee",
                "6:00 AM", "8:00 PM", "Open during winter season", "Online desert permit required via Rann Utsav / BSF checkpost.", "November – February", true, sIds.get("Gujarat"), null),
            makePlace("Somnath Temple", "somnath-temple", "Veraval", "Gujarat", "STATE", "West India", "Temples",
                "First among the twelve sacred Jyotirlinga shrines of Lord Shiva overlooking the Arabian Sea.",
                "Rebuilt in traditional Chaulukya style, Somnath features serene coastal promenades and evening sound-and-light show.",
                "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
                "Somnath Mandir Rd, Prabhas Patan, Gir Somnath, Gujarat 362268", 20.8880, 70.4012,
                "Free Darshan", "Free Darshan", "Free Darshan",
                "6:00 AM", "10:00 PM", "Open all days", freeNote, "October – March", false, sIds.get("Gujarat"), null),
            makePlace("Goa Beaches (Baga & Palolem)", "goa-beaches", "North & South Goa", "Goa", "STATE", "West India", "Beaches",
                "Golden Arabian Sea beaches blending water sports in North Goa with serene palm coves in South Goa.",
                "From vibrant Baga and Calangute to tranquil Palolem and Agonda, Goa offers coastal heritage and seafood shacks.",
                "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
                "Baga / Palolem Beach, Goa 403516", 15.5553, 73.7517,
                "Free Public Access", "Free Public Access", "Free Public Access",
                "Open 24 Hours", "Open 24 Hours", "Open all days", freeNote, "November – March", true, sIds.get("Goa"), null),
            makePlace("Dudhsagar Falls", "dudhsagar-falls", "Sonaulim", "Goa", "STATE", "West India", "Waterfalls",
                "Four-tiered 310-metre 'Sea of Milk' waterfall plunging through Bhagwan Mahaveer Sanctuary.",
                "Accessible by forest jeep safari from Kulem and framed by dramatic railway arches.",
                "/images/jog-falls.jpg",
                "Bhagwan Mahaveer Sanctuary, Mollem, Goa 403410", 15.3144, 74.3143,
                "Forest & Jeep Fee (Verify Goa Forest Portal)", "Verify on Portal", "Verify on Portal",
                "8:30 AM", "4:00 PM", "Closed during peak monsoon", "Jeep safaris operate from Kulem / Collem entry gate.", "October – May", false, sIds.get("Goa"), null),
            makePlace("Mount Abu", "mount-abu", "Sirohi", "Rajasthan", "STATE", "West India", "Mountains",
                "Rajasthan's sole hill station in the Aravalli Range, famed for Dilwara Jain Temples and Nakki Lake.",
                "Enjoy cool mountain air, Sunset Point, Guru Shikhar peak, and exquisite marble carvings at Dilwara.",
                "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
                "Mount Abu, Sirohi District, Rajasthan 307501", 24.5926, 72.7156,
                "Free Town Access", "Free Town Access", "Free Town Access",
                "12:00 PM (Dilwara)", "5:00 PM (Dilwara)", "Open all days", freeNote, "October – March", false, sIds.get("Rajasthan"), null),
            makePlace("Udaipur City Palace", "udaipur-city-palace", "Udaipur", "Rajasthan", "STATE", "West India", "Historical Monuments",
                "Magnificent marble-and-granite palace complex rising majestically above Lake Pichola.",
                "Known as the City of Lakes, Udaipur's palace museum displays royal Mewar armoury, crystal galleries, and lake views.",
                "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
                "Old City, Udaipur, Rajasthan 313001", 24.5764, 73.6835,
                "Verify on City Palace Udaipur Portal", "Verify on Portal", "Verify on Portal",
                "9:30 AM", "5:30 PM", "Open all days", asiNote, "September – March", true, sIds.get("Rajasthan"), null),

            // CENTRAL INDIA
            makePlace("Khajuraho Temples", "khajuraho-temples", "Khajuraho", "Madhya Pradesh", "STATE", "Central India", "Historical Monuments",
                "UNESCO Chandela dynasty sandstone temples celebrated for intricate Nagara-style stone sculptures.",
                "Built between 950 and 1050 CE, the Western Group of Temples led by Kandariya Mahadeva is an architectural jewel.",
                "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80",
                "Khajuraho, Chhatarpur District, Madhya Pradesh 471606", 24.8318, 79.9199,
                "Verify on ASI Portal (Sample)", "Free under 15 yrs (Sample)", "Verify on ASI Portal (Sample)",
                "Sunrise", "Sunset", "Open all days", asiNote, "October – March", true, sIds.get("Madhya Pradesh"), null),
            makePlace("Sanchi Stupa", "sanchi-stupa", "Sanchi", "Madhya Pradesh", "STATE", "Central India", "Historical Monuments",
                "3rd-century BCE UNESCO Buddhist Great Stupa commissioned by Emperor Ashoka with ornate torana gateways.",
                "One of India's oldest stone structures showcasing Jataka tales carved on four sandstone gateways.",
                "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80",
                "Sanchi, Raisen District, Madhya Pradesh 464661", 23.4873, 77.7418,
                "Verify on ASI Portal (Sample)", "Free under 15 yrs (Sample)", "Verify on ASI Portal (Sample)",
                "6:30 AM", "6:30 PM", "Open all days", asiNote, "October – March", false, sIds.get("Madhya Pradesh"), null),
            makePlace("Kanha National Park", "kanha-national-park", "Mandla", "Madhya Pradesh", "STATE", "Central India", "Wildlife",
                "Lush sal and bamboo tiger reserve that inspired Kipling's The Jungle Book and saved the Barasingha.",
                "Offers morning and afternoon safari zones across Kanha, Kisli, Mukki, and Sarhi.",
                "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?auto=format&fit=crop&w=1200&q=80",
                "Kanha Tiger Reserve, Mandla, Madhya Pradesh 481768", 22.3345, 80.6115,
                "Verify on MP Forest Portal", "Verify on Portal", "Verify on Portal",
                "6:00 AM (Safari)", "6:00 PM (Safari)", "Closed July – Sept (Monsoon); Wed afternoons", "Book safari permits via forest.mponline.gov.in.", "November – May", false, sIds.get("Madhya Pradesh"), null),
            makePlace("Bandhavgarh National Park", "bandhavgarh", "Umaria", "Madhya Pradesh", "STATE", "Central India", "Wildlife",
                "Renowned Vindhya hills tiger reserve boasting one of the highest Bengal tiger densities in India.",
                "Features Tala, Magadhi, and Khitauli zones crowned by ancient Bandhavgarh Hill Fort.",
                "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?auto=format&fit=crop&w=1200&q=80",
                "Tala, Umaria District, Madhya Pradesh 484661", 23.7225, 81.0242,
                "Verify on MP Forest Portal", "Verify on Portal", "Verify on Portal",
                "6:00 AM (Safari)", "6:00 PM (Safari)", "Closed July – Sept (Monsoon)", "Advance online safari permit required via MP Forest portal.", "November – May", false, sIds.get("Madhya Pradesh"), null),
            makePlace("Chitrakote Falls", "chitrakote-falls", "Jagdalpur", "Chhattisgarh", "STATE", "Central India", "Waterfalls",
                "The Niagara of India — widest horseshoe-shaped waterfall on the Indravati River in Bastar.",
                "Spanning nearly 300 metres wide during monsoon, Chitrakote cascades amid serene tribal landscapes.",
                "/images/jog-falls.jpg",
                "Chitrakote, Bastar District, Chhattisgarh 494010", 19.2067, 81.7010,
                "Free / Nominal Parking", "Free Access", "Free Access",
                "6:00 AM", "7:00 PM", "Open all days", freeNote, "July – February", true, sIds.get("Chhattisgarh"), null),
            makePlace("Bastar Heritage & Kanger Valley", "bastar", "Jagdalpur", "Chhattisgarh", "STATE", "Central India", "Local Culture & Festivals",
                "Heartland of Chhattisgarh's indigenous crafts, Kutumsar limestone caves, Tirathgarh Falls, and Bastar Dussehra.",
                "Discover bell-metal dokra artisans, lush Kanger Valley National Park, and vibrant tribal haats.",
                "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
                "Jagdalpur, Bastar District, Chhattisgarh 494001", 19.0748, 82.0080,
                "Varies at Kanger Park", "Varies", "Varies",
                "7:00 AM (Park)", "5:00 PM (Park)", "Open all days", freeNote, "October – March", false, sIds.get("Chhattisgarh"), null),

            // NORTH-EAST INDIA
            makePlace("Tawang Monastery", "tawang-monastery", "Tawang", "Arunachal Pradesh", "STATE", "North-East India", "Temples",
                "India's largest Buddhist monastery perched at 10,000 ft overlooking snow-capped Eastern Himalayas.",
                "Founded in 1680-81, Galden Namgey Lhatse houses a giant 8-metre gilded Buddha and ancient manuscripts.",
                "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
                "Tawang, Arunachal Pradesh 790104", 27.5861, 91.8594,
                "Free Entry (ILP required for state)", "Free Entry", "PAP Required",
                "6:00 AM", "6:00 PM", "Open all days", "Inner Line Permit (ILP) required for domestic visitors to Arunachal Pradesh.", "March – Oct", true, sIds.get("Arunachal Pradesh"), null),
            makePlace("Ziro Valley", "ziro-valley", "Ziro", "Arunachal Pradesh", "STATE", "North-East India", "Mountains",
                "UNESCO-tentative pine-ringed valley of the Apatani tribe, terraced paddy fields, and Ziro Music Festival.",
                "Celebrated for sustainable wet-rice fish farming and cool misty plateaus.",
                "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
                "Hapoli, Lower Subansiri, Arunachal Pradesh 791120", 27.5450, 93.8196,
                "Free Valley Access (ILP Required)", "Free Access", "PAP Required",
                "Open 24 Hours", "Open 24 Hours", "Open all days", "Inner Line Permit (ILP) required.", "March – Oct", false, sIds.get("Arunachal Pradesh"), null),
            makePlace("Majuli Island", "majuli-island", "Majuli", "Assam", "STATE", "North-East India", "Local Culture & Festivals",
                "World's largest river island on the Brahmaputra, centre of Assamese Neo-Vaishnavite Satra culture.",
                "Reachable by ferry from Jorhat; experience mask-making at Samaguri Satra and migratory bird wetlands.",
                "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80",
                "Garamur, Majuli District, Assam 785104", 26.9540, 94.1650,
                "Free Island Access (Ferry fare nominal)", "Free Access", "Free Access",
                "6:30 AM (Ferries)", "4:30 PM (Ferries)", "Open all days", freeNote, "October – March", false, sIds.get("Assam"), null),
            makePlace("Loktak Lake", "loktak-lake", "Moirang", "Manipur", "STATE", "North-East India", "Wildlife",
                "Largest freshwater lake in North-East India, famous for floating phumdis and Keibul Lamjao National Park.",
                "Only floating national park in the world, sanctuary of the endangered Sangai brow-antlered deer.",
                "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
                "Sendra Island, Moirang, Bishnupur, Manipur 795133", 24.5594, 93.8147,
                "Free / Nominal Park Entry", "Nominal", "Nominal",
                "6:00 AM", "5:30 PM", "Open all days", freeNote, "October – March", false, sIds.get("Manipur"), null),
            makePlace("Dzukou Valley", "dzukou-valley", "Kohima", "Nagaland", "STATE", "North-East India", "Mountains",
                "Emerald valley of rolling bamboo hills and seasonal Dzukou lilies on the Nagaland-Manipur border.",
                "A premier North-East trekking paradise accessible from Viswema or Zakhama near Kohima.",
                "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
                "Viswema Trek Base, Kohima, Nagaland 797005", 25.5570, 94.0725,
                "Local Eco-Trek Fee (ILP Required)", "Local Fee", "PAP Required",
                "6:00 AM (Trek Entry)", "3:00 PM (Trek Entry)", "Open all days", "Inner Line Permit (ILP) required for Nagaland.", "June – Sept / Nov – Feb", false, sIds.get("Nagaland"), null),
            makePlace("Aizawl & Reiek Hills", "aizawl", "Aizawl", "Mizoram", "STATE", "North-East India", "Mountains",
                "Dramatic ridge-top capital of Mizoram overlooking misty valleys, Durtlang Hills, and Reiek Peak.",
                "Experience Mizo bamboo crafts, Mizoram State Museum, and panoramic cloud-sea mornings.",
                "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
                "Aizawl, Mizoram 796001", 23.7271, 92.7176,
                "Free City Access (ILP Required)", "Free Access", "Free Access",
                "Open 24 Hours", "Open 24 Hours", "Open all days", "Inner Line Permit (ILP) required for Mizoram.", "October – March", false, sIds.get("Mizoram"), null),
            makePlace("Unakoti", "unakoti", "Kailashahar", "Tripura", "STATE", "North-East India", "Historical Monuments",
                "Ancient Shaivite pilgrimage site with colossal 7th–9th century rock-cut bas-reliefs amid jungle hills.",
                "Features towering stone carvings of Lord Shiva (Unakotiswara Kal Bhairava) and lush waterfalls.",
                "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80",
                "Unakoti District, Tripura 799277", 24.3167, 92.0667,
                "Verify on ASI / Tripura Portal", "Free under 15 yrs", "Verify on Portal",
                "6:00 AM", "6:00 PM", "Open all days", asiNote, "October – March", false, sIds.get("Tripura"), null),
            makePlace("Nathula Pass", "nathula-pass", "Gangtok", "Sikkim", "STATE", "North-East India", "Mountains",
                "High-altitude Himalayan mountain pass at 14,140 ft along the historic Old Silk Route.",
                "Offers breathtaking snow peaks and Baba Harbhajan Singh Memorial on the Indo-China border.",
                "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
                "Nathula Pass, East Sikkim, Sikkim 737101", 27.3866, 88.8309,
                "Protected Area Permit Required", "Permit Required", "Restricted",
                "8:00 AM", "1:30 PM", "Closed Mondays & Tuesdays", "Sikkim Tourism permit required (Indian nationals only via registered tour).", "May – Oct / Mar – Apr", false, sIds.get("Sikkim"), null),
            makePlace("Tsomgo Lake (Changu Lake)", "tsomgo-lake", "Gangtok", "Sikkim", "STATE", "North-East India", "Mountains",
                "Glacial alpine lake at 12,313 ft reflecting snow-covered peaks and yak trails.",
                "Sacred emerald-blue lake located 40 km from Gangtok, frozen in winter and surrounded by alpine blooms in summer.",
                "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80",
                "Jawaharlal Nehru Rd, East Sikkim 737101", 27.3742, 88.7634,
                "Protected Area Permit Required", "Permit Required", "Permit Required",
                "7:30 AM", "3:00 PM", "Open all days (Weather dependent)", "Sikkim Tourism permit required before departure from Gangtok.", "March – May / Oct – Dec", true, sIds.get("Sikkim"), null),

            // REMAINING STATES & UNION TERRITORIES (Ensuring 100% 28 States + 8 UTs Coverage)
            makePlace("Mahabodhi Temple", "mahabodhi-temple", "Bodh Gaya", "Bihar", "STATE", "East India", "Temples",
                "UNESCO World Heritage temple marking the exact spot where Gautama Buddha attained enlightenment.",
                "Features the sacred Bodhi Tree, Vajrasana throne, and serene meditation gardens.",
                "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
                "Bodh Gaya, Gaya District, Bihar 824231", 24.6959, 84.9914,
                "Free Entry (Camera fee nominal)", "Free Entry", "Free Entry",
                "5:00 AM", "9:00 PM", "Open all days", freeNote, "October – March", false, sIds.get("Bihar"), null),
            makePlace("Hundru Falls & Ranchi Plateau", "hundru-falls", "Ranchi", "Jharkhand", "STATE", "East India", "Waterfalls",
                "98-metre Subarnarekha River cascade plunging down dramatic granite cliffs near Ranchi.",
                "Surrounded by lush Chota Nagpur forests and scenic viewpoints.",
                "/images/jog-falls.jpg",
                "Hundru, Ranchi District, Jharkhand 835103", 23.4508, 85.6673,
                "Nominal Eco-Parking Fee", "Free Access", "Free Access",
                "6:00 AM", "6:00 PM", "Open all days", freeNote, "July – February", false, sIds.get("Jharkhand"), null),
            makePlace("Brahma Sarovar & Kurukshetra", "kurukshetra", "Kurukshetra", "Haryana", "STATE", "North India", "Historical Monuments",
                "Sacred ancient water tank and heritage site associated with the Mahabharata and Bhagavad Gita.",
                "Explore Brahma Sarovar, Krishna Museum, and Jyotisar heritage complex.",
                "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80",
                "Brahma Sarovar, Kurukshetra, Haryana 136118", 29.9647, 76.8270,
                "Free Public Access", "Free Public Access", "Free Public Access",
                "Open 24 Hours", "Open 24 Hours", "Open all days", freeNote, "October – March", false, sIds.get("Haryana"), null),
            makePlace("Pangong Tso Lake", "pangong-lake", "Leh", "Ladakh", "UNION_TERRITORY", "North India", "Mountains",
                "High-altitude trans-Himalayan salt lake at 14,270 ft famous for shifting turquoise and cobalt hues.",
                "Reached across Chang La Pass from Leh, offering stark mountain reflections and stargazing skies.",
                "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80",
                "Pangong Lake, Leh District, Ladakh 194101", 33.7595, 78.6674,
                "Ladakh Environment Fee Applies", "Nominal", "Permit Required",
                "6:00 AM", "6:00 PM", "Open May – October", "Inner Line Permit / Environment Fee applicable.", "May – September", true, null, uIds.get("Ladakh")),
            makePlace("Rock Garden & Sukhna Lake", "chandigarh-rock-garden", "Chandigarh", "Chandigarh", "UNION_TERRITORY", "North India", "Local Culture & Festivals",
                "Nek Chand's world-renowned 40-acre sculpture garden crafted entirely from recycled ceramics and stone.",
                "Paired with peaceful Sukhna Lake promenades at the Shivalik foothills.",
                "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
                "Sector 1, Chandigarh 160001", 30.7525, 76.8101,
                "Verify on Chandigarh Tourism Portal (Sample)", "Verify on Portal", "Verify on Portal",
                "9:00 AM", "6:00 PM", "Open all days", freeNote, "October – March", false, null, uIds.get("Chandigarh")),
            makePlace("Radhanagar Beach", "radhanagar-beach", "Havelock Island", "Andaman & Nicobar Islands", "UNION_TERRITORY", "South India", "Beaches",
                "Asia's celebrated turquoise crescent beach backed by tropical rainforest on Swaraj Dweep.",
                "Famed for powder-white sands, calm swimming waters, and fiery Bay of Bengal sunsets.",
                "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
                "Swaraj Dweep (Havelock), Andaman & Nicobar Islands 744211", 11.9840, 92.9516,
                "Free Public Access", "Free Public Access", "Free Public Access",
                "6:00 AM", "6:00 PM", "Open all days", freeNote, "November – April", true, null, uIds.get("Andaman & Nicobar Islands")),
            makePlace("Agatti & Bangaram Atoll", "agatti-lakshadweep", "Agatti", "Lakshadweep", "UNION_TERRITORY", "South India", "Beaches",
                "Pristine coral reef lagoon islands in the Arabian Sea renowned for snorkeling and kayaking.",
                "Crystal-clear shallow lagoons teeming with sea turtles and vibrant coral gardens.",
                "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
                "Agatti Island, Lakshadweep 682553", 10.8568, 72.1945,
                "Entry Permit Required (SPORTS Lakshadweep)", "Permit Required", "Permit Required",
                "Open 24 Hours", "Open 24 Hours", "Open all days", "Lakshadweep entry permit required via epermit.utl.gov.in.", "October – May", false, null, uIds.get("Lakshadweep")),
            makePlace("Promenade Beach & White Town", "puducherry-promenade", "Puducherry", "Puducherry", "UNION_TERRITORY", "South India", "Beaches",
                "French-colonial coastal boulevard with pastel heritage villas, Auroville, and serene sea breeze.",
                "Walk along vehicle-free Rock Beach in the evening and explore Rue Romain Rolland cafes.",
                "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
                "Goubert Ave, White Town, Puducherry 605001", 11.9338, 79.8359,
                "Free Public Access", "Free Public Access", "Free Public Access",
                "Open 24 Hours", "Open 24 Hours", "Open all days", freeNote, "October – March", false, null, uIds.get("Puducherry")),
            makePlace("Diu Fort & Nagoa Beach", "diu-fort", "Diu", "Dadra & Nagar Haveli and Daman & Diu", "UNION_TERRITORY", "West India", "Historical Monuments",
                "16th-century Portuguese coastal sea fort overlooking the Arabian Sea alongside palm-fringed Nagoa Beach.",
                "Explore massive stone ramparts, lighthouses, and tranquil island beaches.",
                "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80",
                "Fort Rd, Diu 362520", 20.7141, 70.9964,
                "Free Fort Access", "Free Fort Access", "Free Fort Access",
                "8:00 AM", "6:00 PM", "Open all days", freeNote, "October – March", false, null, uIds.get("Dadra & Nagar Haveli and Daman & Diu"))
        );

        return destinationRepository.saveAll(list);
    }

    private State makeState(String name, String code, String region, String capital, String tagline) {
        State s = new State();
        s.setName(name);
        s.setCode(code);
        s.setRegion(region);
        s.setCapital(capital);
        s.setTagline(tagline);
        return s;
    }

    private UnionTerritory makeUT(String name, String code, String region, String capital, String tagline) {
        UnionTerritory u = new UnionTerritory();
        u.setName(name);
        u.setCode(code);
        u.setRegion(region);
        u.setCapital(capital);
        u.setTagline(tagline);
        return u;
    }

    private Destination makePlace(String name, String slug, String city, String stateName, String territoryType,
                                  String region, String category, String shortDesc, String desc, String img, String addr,
                                  double lat, double lon, String adultFee, String childFee, String foreignFee,
                                  String open, String close, String holiday, String specialInfo, String season,
                                  boolean popular, Long stateId, Long utId) {
        Destination d = new Destination();
        d.setName(name);
        d.setSlug(slug);
        d.setCity(city);
        d.setStateName(stateName);
        d.setTerritoryType(territoryType);
        d.setRegion(region);
        d.setCategory(category);
        d.setShortDescription(shortDesc);
        d.setDescription(desc);
        d.setImageUrl(img);
        d.setLocationAddress(addr);
        d.setLatitude(lat);
        d.setLongitude(lon);
        d.setAdultEntryFee(adultFee);
        d.setChildEntryFee(childFee);
        d.setForeignEntryFee(foreignFee);
        d.setOpeningTime(open);
        d.setClosingTime(close);
        d.setWeeklyHoliday(holiday);
        d.setSpecialTicketInfo(specialInfo);
        d.setBestSeason(season);
        d.setIsPopular(popular);
        d.setIsSampleData(true);
        d.setAverageRating(4.8);
        d.setReviewCount(1);
        d.setStateId(stateId);
        d.setUtId(utId);
        return d;
    }

    private Homestay createStay(String name, Long destId, String stateName, String loc, String addr, String roomType,
                                int maxGuests, int rooms, double price, String checkIn, String checkOut,
                                String facilities, String desc, String phone, String email, String img, double rating) {
        Homestay h = new Homestay();
        h.setName(name);
        h.setDestinationId(destId);
        h.setStateName(stateName);
        h.setLocation(loc);
        h.setAddress(addr);
        h.setRoomType(roomType);
        h.setMaxGuests(maxGuests);
        h.setAvailableRooms(rooms);
        h.setAvailable(true);
        h.setPricePerNight(BigDecimal.valueOf(price));
        h.setCheckInTime(checkIn);
        h.setCheckOutTime(checkOut);
        h.setFacilities(facilities);
        h.setDescription(desc);
        h.setContactPhone(phone);
        h.setContactEmail(email);
        h.setImageUrl(img);
        h.setRating(rating);
        return h;
    }

    private TourGuide createGuide(String name, Long destId, String stateName, String loc, String langs,
                                  int exp, String spec, double price, String bio, String phone, String img, double rating) {
        TourGuide g = new TourGuide();
        g.setFullName(name);
        g.setDestinationId(destId);
        g.setStateName(stateName);
        g.setLocation(loc);
        g.setLanguages(langs);
        g.setExperienceYears(exp);
        g.setSpecialty(spec);
        g.setPricePerDay(BigDecimal.valueOf(price));
        g.setBio(bio);
        g.setPhone(phone);
        g.setCertified(true);
        g.setAvailable(true);
        g.setImageUrl(img);
        g.setRating(rating);
        return g;
    }

    private TravelPackage createPackage(String title, Long destId, String stateName, String duration, int daysCount,
                                        double price, String accommodation, String highlights, String itinerary,
                                        String includes, String img, int maxGroup, boolean trending, double rating) {
        TravelPackage p = new TravelPackage();
        p.setTitle(title);
        p.setDestinationId(destId);
        p.setStateName(stateName);
        p.setDuration(duration);
        p.setDaysCount(daysCount);
        p.setPricePerPerson(BigDecimal.valueOf(price));
        p.setAccommodation(accommodation);
        p.setHighlights(highlights);
        p.setItinerary(itinerary);
        p.setIncludes(includes);
        p.setImageUrl(img);
        p.setMaxGroupSize(maxGroup);
        p.setTrending(trending);
        p.setRating(rating);
        return p;
    }

    private Restaurant createRestaurant(String name, Long destId, String stateName, String loc, String cuisine,
                                        String dishes, double priceTwo, String priceRange, String hours, String off,
                                        boolean veg, String desc, String img, double rating) {
        Restaurant r = new Restaurant();
        r.setName(name);
        r.setDestinationId(destId);
        r.setStateName(stateName);
        r.setLocation(loc);
        r.setCuisineType(cuisine);
        r.setFamousDishes(dishes);
        r.setAvgPriceForTwo(BigDecimal.valueOf(priceTwo));
        r.setPriceRange(priceRange);
        r.setOpeningHours(hours);
        r.setWeeklyOff(off);
        r.setVegOnly(veg);
        r.setDescription(desc);
        r.setImageUrl(img);
        r.setRating(rating);
        return r;
    }

    private GalleryPhoto createPhoto(String title, String cat, String stateName, String loc, Long destId, String caption, String img) {
        GalleryPhoto gp = new GalleryPhoto();
        gp.setTitle(title);
        gp.setCategory(cat);
        gp.setStateName(stateName);
        gp.setLocation(loc);
        gp.setDestinationId(destId);
        gp.setCaption(caption);
        gp.setImageUrl(img);
        return gp;
    }

    private Review createReview(Long userId, Long destId, String name, int rating, String title, String comment, LocalDate date) {
        Review r = new Review();
        r.setUserId(userId);
        r.setDestinationId(destId);
        r.setReviewerName(name);
        r.setRating(rating);
        r.setTitle(title);
        r.setComment(comment);
        r.setVisitDate(date);
        return r;
    }
}
