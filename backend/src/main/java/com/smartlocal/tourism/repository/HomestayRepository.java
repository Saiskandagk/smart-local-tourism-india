package com.smartlocal.tourism.repository;

import com.smartlocal.tourism.model.Homestay;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface HomestayRepository extends JpaRepository<Homestay, Long> {
    List<Homestay> findByDestinationId(Long destinationId);
    List<Homestay> findByLocationContainingIgnoreCaseOrNameContainingIgnoreCase(String location, String name);
}
