package com.example.StoreRating.controller;

import com.example.StoreRating.service.RatingService;
import com.example.StoreRating.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ratings")
@CrossOrigin(origins = "http://localhost:5173")
public class RatingController {

    @Autowired
    private RatingService ratingService;

    @Autowired
    private UserRepository userRepository;

    // Submit rating
    @PostMapping
    public ResponseEntity<?> submitRating(
            @RequestParam Long storeId,
            @RequestParam Integer rating,
            Authentication authentication) {
        try {
            String email = authentication.getName();
            Long userId = userRepository
                .findByEmail(email).get().getId();
            String msg = ratingService
                .submitRating(userId, storeId, rating);
            return ResponseEntity.ok(msg);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Update rating
    @PutMapping
    public ResponseEntity<?> updateRating(
            @RequestParam Long storeId,
            @RequestParam Integer rating,
            Authentication authentication) {
        try {
            String email = authentication.getName();
            Long userId = userRepository
                .findByEmail(email).get().getId();
            String msg = ratingService
                .updateRating(userId, storeId, rating);
            return ResponseEntity.ok(msg);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}