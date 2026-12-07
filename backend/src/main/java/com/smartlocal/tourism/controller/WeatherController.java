package com.smartlocal.tourism.controller;

import com.smartlocal.tourism.service.WeatherService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/weather")
public class WeatherController {

    private final WeatherService weatherService;

    public WeatherController(WeatherService weatherService) {
        this.weatherService = weatherService;
    }

    @GetMapping
    public Map<String, Object> getWeather(
            @RequestParam(defaultValue = "12.9716") double lat,
            @RequestParam(defaultValue = "77.5946") double lon,
            @RequestParam(defaultValue = "Bengaluru, Karnataka") String location) {
        return weatherService.getWeather(lat, lon, location);
    }
}
