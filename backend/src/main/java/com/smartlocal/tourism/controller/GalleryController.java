package com.smartlocal.tourism.controller;

import com.smartlocal.tourism.model.GalleryPhoto;
import com.smartlocal.tourism.repository.GalleryPhotoRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/gallery")
public class GalleryController {

    private final GalleryPhotoRepository galleryRepository;

    public GalleryController(GalleryPhotoRepository galleryRepository) {
        this.galleryRepository = galleryRepository;
    }

    @GetMapping
    public List<GalleryPhoto> getAll(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String state) {
        return galleryRepository.findAll().stream()
                .filter(p -> category == null || category.isBlank() || "All".equalsIgnoreCase(category)
                        || p.getCategory().equalsIgnoreCase(category.trim()))
                .filter(p -> state == null || state.isBlank() || "All".equalsIgnoreCase(state)
                        || p.getStateName().equalsIgnoreCase(state.trim()))
                .collect(Collectors.toList());
    }
}
