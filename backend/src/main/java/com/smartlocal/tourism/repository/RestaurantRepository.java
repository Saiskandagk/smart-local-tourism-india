package com.smartlocal.tourism.repository;

import com.smartlocal.tourism.model.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RestaurantRepository extends JpaRepository<Restaurant, Long> {
    List<Restaurant> findByDestinationId(Long destinationId);
    List<Restaurant> findByVegOnlyTrue();
}
