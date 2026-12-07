package com.smartlocal.tourism.controller;

import com.smartlocal.tourism.model.Destination;
import com.smartlocal.tourism.repository.DestinationRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/destinations")
public class DestinationController {

    private final DestinationRepository destinationRepository;

    public DestinationController(DestinationRepository destinationRepository) {
        this.destinationRepository = destinationRepository;
    }

    @GetMapping
    public List<Destination> getAll(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String state,
            @RequestParam(required = false) String region,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Boolean popular) {

        List<Destination> results = (q != null && !q.isBlank())
                ? destinationRepository.search(q.trim())
                : destinationRepository.findAll();

        return results.stream()
                .filter(d -> state == null || state.isBlank() || "All".equalsIgnoreCase(state)
                        || d.getStateName().equalsIgnoreCase(state.trim()))
                .filter(d -> region == null || region.isBlank() || "All".equalsIgnoreCase(region)
                        || d.getRegion().equalsIgnoreCase(region.trim()))
                .filter(d -> category == null || category.isBlank() || "All".equalsIgnoreCase(category)
                        || d.getCategory().equalsIgnoreCase(category.trim()))
                .filter(d -> !Boolean.TRUE.equals(popular) || Boolean.TRUE.equals(d.getIsPopular()))
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Destination> getById(@PathVariable Long id) {
        return destinationRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
