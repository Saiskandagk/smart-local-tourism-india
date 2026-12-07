package com.smartlocal.tourism.service;

import com.smartlocal.tourism.dto.BookingRequest;
import com.smartlocal.tourism.model.Booking;
import com.smartlocal.tourism.model.User;
import com.smartlocal.tourism.repository.BookingRepository;
import com.smartlocal.tourism.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.Year;
import java.util.List;
import java.util.UUID;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;

    public BookingService(BookingRepository bookingRepository, UserRepository userRepository) {
        this.bookingRepository = bookingRepository;
        this.userRepository = userRepository;
    }

    public Booking createBooking(String userEmail, BookingRequest req) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalArgumentException("Please log in to complete booking."));

        if (req.getCheckOutDate() != null && req.getCheckOutDate().isBefore(req.getCheckInDate())) {
            throw new IllegalArgumentException("Check-out date cannot be before check-in date.");
        }

        Booking booking = new Booking();
        booking.setBookingCode("SLT-" + Year.now().getValue() + "-" +
                UUID.randomUUID().toString().substring(0, 6).toUpperCase());
        booking.setUserId(user.getId());
        booking.setBookingType(req.getBookingType().trim().toUpperCase());
        booking.setReferenceId(req.getReferenceId());
        booking.setItemName(req.getItemName().trim());
        booking.setCustomerName(req.getCustomerName().trim());
        booking.setCustomerEmail(req.getCustomerEmail().trim());
        booking.setCustomerPhone(req.getCustomerPhone().trim());
        booking.setCheckInDate(req.getCheckInDate());
        booking.setCheckOutDate(req.getCheckOutDate() != null ? req.getCheckOutDate() : req.getCheckInDate().plusDays(1));
        booking.setGuests(req.getGuests() != null ? req.getGuests() : 1);
        booking.setTotalPrice(req.getTotalPrice());
        booking.setSpecialRequests(req.getSpecialRequests());
        booking.setStatus("CONFIRMED");

        return bookingRepository.save(booking);
    }

    public List<Booking> getMyBookings(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalArgumentException("User not found."));
        return bookingRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
    }

    public Booking cancelBooking(Long id, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalArgumentException("User not found."));
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found."));

        if (!booking.getUserId().equals(user.getId()) && !"ADMIN".equalsIgnoreCase(user.getRole())) {
            throw new IllegalArgumentException("You are not authorized to cancel this booking.");
        }
        booking.setStatus("CANCELLED");
        return bookingRepository.save(booking);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAllByOrderByCreatedAtDesc();
    }

    public Booking updateStatus(Long id, String status) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found."));
        booking.setStatus(status.toUpperCase());
        return bookingRepository.save(booking);
    }
}
