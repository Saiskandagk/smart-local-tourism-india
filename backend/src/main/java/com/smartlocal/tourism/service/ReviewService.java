package com.smartlocal.tourism.service;

import com.smartlocal.tourism.dto.ReviewRequest;
import com.smartlocal.tourism.model.Destination;
import com.smartlocal.tourism.model.Review;
import com.smartlocal.tourism.model.User;
import com.smartlocal.tourism.repository.DestinationRepository;
import com.smartlocal.tourism.repository.ReviewRepository;
import com.smartlocal.tourism.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final DestinationRepository destinationRepository;
    private final UserRepository userRepository;

    public ReviewService(ReviewRepository reviewRepository,
                         DestinationRepository destinationRepository,
                         UserRepository userRepository) {
        this.reviewRepository = reviewRepository;
        this.destinationRepository = destinationRepository;
        this.userRepository = userRepository;
    }

    public List<Review> getByDestination(Long destinationId, String sort) {
        if ("highest".equalsIgnoreCase(sort)) {
            return reviewRepository.findByDestinationIdOrderByRatingDescCreatedAtDesc(destinationId);
        }
        return reviewRepository.findByDestinationIdOrderByCreatedAtDesc(destinationId);
    }

    public List<Review> getByUserEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found."));
        return reviewRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
    }

    public List<Review> getAll(String sort) {
        if ("highest".equalsIgnoreCase(sort)) {
            return reviewRepository.findAllByOrderByRatingDescCreatedAtDesc();
        }
        return reviewRepository.findAllByOrderByCreatedAtDesc();
    }

    @Transactional
    public Review addReview(String userEmail, ReviewRequest req) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalArgumentException("User not found."));
        Destination destination = destinationRepository.findById(req.getDestinationId())
                .orElseThrow(() -> new IllegalArgumentException("Destination not found."));

        Review review = new Review();
        review.setUserId(user.getId());
        review.setDestinationId(destination.getId());
        review.setReviewerName(user.getFullName());
        review.setRating(req.getRating());
        review.setTitle(req.getTitle() != null && !req.getTitle().isBlank()
                ? req.getTitle().trim()
                : "Traveler Experience at " + destination.getName());
        review.setComment(req.getComment().trim());
        review.setPhotoUrl(req.getPhotoUrl());
        review.setVisitDate(req.getVisitDate() != null ? req.getVisitDate() : LocalDate.now());

        Review saved = reviewRepository.save(review);
        recalculateDestinationRating(destination);
        return saved;
    }

    @Transactional
    public void deleteReview(Long reviewId) {
        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new IllegalArgumentException("Review not found."));
        Long destId = review.getDestinationId();
        reviewRepository.delete(review);
        destinationRepository.findById(destId).ifPresent(this::recalculateDestinationRating);
    }

    private void recalculateDestinationRating(Destination destination) {
        List<Review> reviews = reviewRepository.findByDestinationIdOrderByCreatedAtDesc(destination.getId());
        if (reviews.isEmpty()) {
            destination.setAverageRating(4.6);
            destination.setReviewCount(0);
        } else {
            double avg = reviews.stream().mapToInt(Review::getRating).average().orElse(4.6);
            destination.setAverageRating(Math.round(avg * 10.0) / 10.0);
            destination.setReviewCount(reviews.size());
        }
        destinationRepository.save(destination);
    }
}
