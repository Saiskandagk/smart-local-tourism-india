package com.smartlocal.tourism.controller;

import com.smartlocal.tourism.dto.BookingRequest;
import com.smartlocal.tourism.model.Booking;
import com.smartlocal.tourism.service.BookingService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @PostMapping
    public ResponseEntity<Booking> createBooking(Authentication auth, @Valid @RequestBody BookingRequest req) {
        return ResponseEntity.ok(bookingService.createBooking(auth.getName(), req));
    }

    @GetMapping("/my")
    public List<Booking> getMyBookings(Authentication auth) {
        return bookingService.getMyBookings(auth.getName());
    }

    @PatchMapping("/{id}/cancel")
    public ResponseEntity<Booking> cancelBooking(@PathVariable Long id, Authentication auth) {
        return ResponseEntity.ok(bookingService.cancelBooking(id, auth.getName()));
    }
}
