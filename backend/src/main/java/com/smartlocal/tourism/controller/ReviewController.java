package com.smartlocal.tourism.controller;

import com.smartlocal.tourism.dto.ReviewRequest;
import com.smartlocal.tourism.model.Review;
import com.smartlocal.tourism.service.ReviewService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @GetMapping
    public List<Review> getAll(
            @RequestParam(required = false) Long destinationId,
            @RequestParam(defaultValue = "latest") String sort) {
        if (destinationId != null) {
            return reviewService.getByDestination(destinationId, sort);
        }
        return reviewService.getAll(sort);
    }

    @GetMapping("/my")
    public List<Review> getMyReviews(Authentication auth) {
        return reviewService.getByUserEmail(auth.getName());
    }

    @PostMapping
    public ResponseEntity<Review> addReview(Authentication auth, @Valid @RequestBody ReviewRequest req) {
        return ResponseEntity.ok(reviewService.addReview(auth.getName(), req));
    }
}
