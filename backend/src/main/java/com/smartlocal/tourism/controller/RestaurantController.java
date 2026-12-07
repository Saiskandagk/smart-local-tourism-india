package com.smartlocal.tourism.controller;

import com.smartlocal.tourism.model.Restaurant;
import com.smartlocal.tourism.repository.RestaurantRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/restaurants")
public class RestaurantController {

    private final RestaurantRepository restaurantRepository;

    public RestaurantController(RestaurantRepository restaurantRepository) {
        this.restaurantRepository = restaurantRepository;
    }

    @GetMapping
    public List<Restaurant> getAll(
            @RequestParam(required = false) Long destinationId,
            @RequestParam(required = false) Boolean vegOnly) {
        if (destinationId != null) {
            return restaurantRepository.findByDestinationId(destinationId);
        }
        if (Boolean.TRUE.equals(vegOnly)) {
            return restaurantRepository.findByVegOnlyTrue();
        }
        return restaurantRepository.findAll();
    }
}
