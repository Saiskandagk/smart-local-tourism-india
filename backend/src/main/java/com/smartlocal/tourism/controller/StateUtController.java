package com.smartlocal.tourism.controller;

import com.smartlocal.tourism.model.State;
import com.smartlocal.tourism.model.UnionTerritory;
import com.smartlocal.tourism.repository.StateRepository;
import com.smartlocal.tourism.repository.UnionTerritoryRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class StateUtController {

    private final StateRepository stateRepository;
    private final UnionTerritoryRepository utRepository;

    public StateUtController(StateRepository stateRepository, UnionTerritoryRepository utRepository) {
        this.stateRepository = stateRepository;
        this.utRepository = utRepository;
    }

    @GetMapping("/states")
    public List<State> getAllStates(@RequestParam(required = false) String region) {
        if (region != null && !region.isBlank() && !"All".equalsIgnoreCase(region)) {
            return stateRepository.findByRegionIgnoreCase(region.trim());
        }
        return stateRepository.findAll();
    }

    @GetMapping("/union-territories")
    public List<UnionTerritory> getAllUnionTerritories() {
        return utRepository.findAll();
    }
}
