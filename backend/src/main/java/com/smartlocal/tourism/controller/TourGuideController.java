package com.smartlocal.tourism.controller;

import com.smartlocal.tourism.model.TourGuide;
import com.smartlocal.tourism.repository.TourGuideRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/guides")
public class TourGuideController {

    private final TourGuideRepository tourGuideRepository;

    public TourGuideController(TourGuideRepository tourGuideRepository) {
        this.tourGuideRepository = tourGuideRepository;
    }

    @GetMapping
    public List<TourGuide> getAll(
            @RequestParam(required = false) Long destinationId,
            @RequestParam(required = false) String language) {
        if (destinationId != null) {
            return tourGuideRepository.findByDestinationId(destinationId);
        }
        if (language != null && !language.isBlank() && !"All".equalsIgnoreCase(language)) {
            return tourGuideRepository.findByLanguagesContainingIgnoreCase(language.trim());
        }
        return tourGuideRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<TourGuide> getById(@PathVariable Long id) {
        return tourGuideRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
