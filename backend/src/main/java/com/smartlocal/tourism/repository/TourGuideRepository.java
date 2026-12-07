package com.smartlocal.tourism.repository;

import com.smartlocal.tourism.model.TourGuide;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TourGuideRepository extends JpaRepository<TourGuide, Long> {
    List<TourGuide> findByDestinationId(Long destinationId);
    List<TourGuide> findByLanguagesContainingIgnoreCase(String language);
}
