package com.smartlocal.tourism.service;

import com.smartlocal.tourism.dto.AuthRequest;
import com.smartlocal.tourism.dto.AuthResponse;
import com.smartlocal.tourism.dto.RegisterRequest;
import com.smartlocal.tourism.model.User;
import com.smartlocal.tourism.repository.UserRepository;
import com.smartlocal.tourism.security.JwtUtil;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    public AuthResponse register(RegisterRequest req) {
        if (userRepository.existsByEmail(req.getEmail().trim().toLowerCase())) {
            throw new IllegalArgumentException("An account with this email already exists.");
        }

        User user = new User();
        user.setFullName(req.getFullName().trim());
        user.setEmail(req.getEmail().trim().toLowerCase());
        user.setPassword(passwordEncoder.encode(req.getPassword()));
        user.setPhone(req.getPhone() != null ? req.getPhone().trim() : "");
        user.setCity(req.getCity() != null ? req.getCity().trim() : "New Delhi");
        user.setRole("USER");
        user.setActive(true);

        User saved = userRepository.save(user);
        String token = jwtUtil.generateToken(saved.getEmail(), saved.getRole(), saved.getId());
        return new AuthResponse(token, saved.getId(), saved.getFullName(), saved.getEmail(),
                saved.getPhone(), saved.getCity(), saved.getRole());
    }

    public AuthResponse login(AuthRequest req) {
        User user = userRepository.findByEmail(req.getEmail().trim().toLowerCase())
                .orElseThrow(() -> new IllegalArgumentException("Invalid email or password."));

        if (Boolean.FALSE.equals(user.getActive())) {
            throw new IllegalArgumentException("This account has been deactivated by an administrator.");
        }

        if (!passwordEncoder.matches(req.getPassword(), user.getPassword())) {
            throw new IllegalArgumentException("Invalid email or password.");
        }

        String token = jwtUtil.generateToken(user.getEmail(), user.getRole(), user.getId());
        return new AuthResponse(token, user.getId(), user.getFullName(), user.getEmail(),
                user.getPhone(), user.getCity(), user.getRole());
    }

    public User updateProfile(String email, Map<String, String> updates) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found."));
        if (updates.containsKey("fullName") && !updates.get("fullName").isBlank()) {
            user.setFullName(updates.get("fullName").trim());
        }
        if (updates.containsKey("phone")) {
            user.setPhone(updates.get("phone").trim());
        }
        if (updates.containsKey("city")) {
            user.setCity(updates.get("city").trim());
        }
        return userRepository.save(user);
    }

    public Map<String, String> resetPassword(String email, String newPassword) {
        User user = userRepository.findByEmail(email.trim().toLowerCase())
                .orElseThrow(() -> new IllegalArgumentException("No account registered with this email."));
        if (newPassword == null || newPassword.length() < 6) {
            throw new IllegalArgumentException("New password must be at least 6 characters.");
        }
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
        return Map.of("message", "Password updated successfully. You can now sign in with your new password.");
    }
}
