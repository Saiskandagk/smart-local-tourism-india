package com.smartlocal.tourism.controller;

import com.smartlocal.tourism.model.TravelPackage;
import com.smartlocal.tourism.repository.TravelPackageRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/packages")
public class PackageController {

    private final TravelPackageRepository packageRepository;

    public PackageController(TravelPackageRepository packageRepository) {
        this.packageRepository = packageRepository;
    }

    @GetMapping
    public List<TravelPackage> getAll(@RequestParam(required = false) Long destinationId) {
        if (destinationId != null) {
            return packageRepository.findByDestinationId(destinationId);
        }
        return packageRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<TravelPackage> getById(@PathVariable Long id) {
        return packageRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
