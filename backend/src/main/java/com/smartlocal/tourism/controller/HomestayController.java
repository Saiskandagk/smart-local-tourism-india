package com.smartlocal.tourism.controller;

import com.smartlocal.tourism.model.Homestay;
import com.smartlocal.tourism.repository.HomestayRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/homestays")
public class HomestayController {

    private final HomestayRepository homestayRepository;

    public HomestayController(HomestayRepository homestayRepository) {
        this.homestayRepository = homestayRepository;
    }

    @GetMapping
    public List<Homestay> getAll(
            @RequestParam(required = false) Long destinationId,
            @RequestParam(required = false) String q) {
        if (destinationId != null) {
            return homestayRepository.findByDestinationId(destinationId);
        }
        if (q != null && !q.isBlank()) {
            return homestayRepository.findByLocationContainingIgnoreCaseOrNameContainingIgnoreCase(q.trim(), q.trim());
        }
        return homestayRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Homestay> getById(@PathVariable Long id) {
        return homestayRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
