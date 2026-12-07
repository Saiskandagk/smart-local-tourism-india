package com.smartlocal.tourism.controller;

import com.smartlocal.tourism.model.User;
import com.smartlocal.tourism.model.UserFavorite;
import com.smartlocal.tourism.repository.UserFavoriteRepository;
import com.smartlocal.tourism.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/favorites")
public class FavoriteController {

    private final UserFavoriteRepository favoriteRepository;
    private final UserRepository userRepository;

    public FavoriteController(UserFavoriteRepository favoriteRepository, UserRepository userRepository) {
        this.favoriteRepository = favoriteRepository;
        this.userRepository = userRepository;
    }

    @GetMapping
    public List<Long> getMyFavorites(Authentication auth) {
        User user = userRepository.findByEmail(auth.getName())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        return favoriteRepository.findByUserId(user.getId())
                .stream()
                .map(UserFavorite::getDestinationId)
                .toList();
    }

    @PostMapping("/{destinationId}")
    public ResponseEntity<?> addFavorite(Authentication auth, @PathVariable Long destinationId) {
        User user = userRepository.findByEmail(auth.getName())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        if (favoriteRepository.findByUserIdAndDestinationId(user.getId(), destinationId).isEmpty()) {
            UserFavorite fav = new UserFavorite();
            fav.setUserId(user.getId());
            fav.setDestinationId(destinationId);
            favoriteRepository.save(fav);
        }
        return ResponseEntity.ok(Map.of("saved", true, "destinationId", destinationId));
    }

    @DeleteMapping("/{destinationId}")
    @Transactional
    public ResponseEntity<?> removeFavorite(Authentication auth, @PathVariable Long destinationId) {
        User user = userRepository.findByEmail(auth.getName())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        favoriteRepository.deleteByUserIdAndDestinationId(user.getId(), destinationId);
        return ResponseEntity.ok(Map.of("saved", false, "destinationId", destinationId));
    }
}
