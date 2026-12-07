package com.smartlocal.tourism.repository;

import com.smartlocal.tourism.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long> {
    List<Review> findByDestinationIdOrderByCreatedAtDesc(Long destinationId);
    List<Review> findByDestinationIdOrderByRatingDescCreatedAtDesc(Long destinationId);
    List<Review> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<Review> findAllByOrderByCreatedAtDesc();
    List<Review> findAllByOrderByRatingDescCreatedAtDesc();
}
