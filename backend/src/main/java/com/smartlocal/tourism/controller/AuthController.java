package com.smartlocal.tourism.controller;

import com.smartlocal.tourism.dto.AuthRequest;
import com.smartlocal.tourism.dto.AuthResponse;
import com.smartlocal.tourism.dto.RegisterRequest;
import com.smartlocal.tourism.model.User;
import com.smartlocal.tourism.repository.UserRepository;
import com.smartlocal.tourism.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final UserRepository userRepository;

    public AuthController(AuthService authService, UserRepository userRepository) {
        this.authService = authService;
        this.userRepository = userRepository;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest req) {
        return ResponseEntity.ok(authService.register(req));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody AuthRequest req) {
        return ResponseEntity.ok(authService.login(req));
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<Map<String, String>> forgotPassword(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "");
        String newPassword = body.getOrDefault("newPassword", "");
        return ResponseEntity.ok(authService.resetPassword(email, newPassword));
    }

    @GetMapping("/me")
    public ResponseEntity<?> getProfile(Authentication auth) {
        if (auth == null) {
            return ResponseEntity.status(401).body(Map.of("error", "Not authenticated"));
        }
        User user = userRepository.findByEmail(auth.getName())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        return ResponseEntity.ok(Map.of(
                "id", user.getId(),
                "fullName", user.getFullName(),
                "email", user.getEmail(),
                "phone", user.getPhone() != null ? user.getPhone() : "",
                "city", user.getCity() != null ? user.getCity() : "",
                "role", user.getRole()
        ));
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(Authentication auth, @RequestBody Map<String, String> updates) {
        if (auth == null) {
            return ResponseEntity.status(401).body(Map.of("error", "Not authenticated"));
        }
        User updated = authService.updateProfile(auth.getName(), updates);
        return ResponseEntity.ok(Map.of(
                "id", updated.getId(),
                "fullName", updated.getFullName(),
                "email", updated.getEmail(),
                "phone", updated.getPhone() != null ? updated.getPhone() : "",
                "city", updated.getCity() != null ? updated.getCity() : "",
                "role", updated.getRole()
        ));
    }
}
