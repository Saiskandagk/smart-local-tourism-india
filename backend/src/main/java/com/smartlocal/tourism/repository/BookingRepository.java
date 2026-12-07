package com.smartlocal.tourism.repository;

import com.smartlocal.tourism.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<Booking> findByCustomerEmailOrderByCreatedAtDesc(String email);
    List<Booking> findAllByOrderByCreatedAtDesc();
}
