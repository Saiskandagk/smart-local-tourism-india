package com.smartlocal.tourism.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class ApiIndexController {

    @GetMapping({"", "/"})
    public Map<String, Object> index() {
        Map<String, Object> info = new LinkedHashMap<>();
        info.put("application", "Smart Local Tourism Business Portal - India");
        info.put("status", "RUNNING");
        info.put("frontendUrl", "http://localhost:5173");
        info.put("endpoints", List.of(
                "GET /api/destinations",
                "GET /api/states",
                "GET /api/union-territories",
                "GET /api/homestays",
                "GET /api/guides",
                "GET /api/packages",
                "GET /api/restaurants",
                "GET /api/gallery",
                "GET /api/reviews",
                "GET /api/weather?lat=27.1751&lon=78.0421&location=Taj+Mahal",
                "POST /api/auth/login",
                "POST /api/auth/register"
        ));
        return info;
    }

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of("status", "UP");
    }
}
