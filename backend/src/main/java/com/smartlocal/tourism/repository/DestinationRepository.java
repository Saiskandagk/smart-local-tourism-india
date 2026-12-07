package com.smartlocal.tourism.repository;

import com.smartlocal.tourism.model.Destination;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface DestinationRepository extends JpaRepository<Destination, Long> {
    Optional<Destination> findBySlug(String slug);
    List<Destination> findByIsPopularTrue();
    List<Destination> findByCategoryIgnoreCase(String category);
    List<Destination> findByStateNameIgnoreCase(String stateName);
    List<Destination> findByRegionIgnoreCase(String region);

    @Query("SELECT d FROM Destination d WHERE " +
           "LOWER(d.name) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
           "LOWER(d.city) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
           "LOWER(d.stateName) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
           "LOWER(d.region) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
           "LOWER(d.category) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
           "LOWER(d.shortDescription) LIKE LOWER(CONCAT('%', :q, '%'))")
    List<Destination> search(@Param("q") String query);
}
