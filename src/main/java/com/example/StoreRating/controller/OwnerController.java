package com.example.StoreRating.controller;

import com.example.StoreRating.dto.StoreDTO;
import com.example.StoreRating.repository.UserRepository;
import com.example.StoreRating.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/owner")
@CrossOrigin(origins = "http://localhost:5173")
public class OwnerController {

    @Autowired
    private StoreService storeService;

    @Autowired
    private RatingService ratingService;

    @Autowired
    private UserRepository userRepository;

    // Owner dashboard
    @GetMapping("/dashboard")
    public ResponseEntity<?> getDashboard(
            Authentication authentication) {
        try {
            String email = authentication.getName();
            Long ownerId = userRepository
                .findByEmail(email).get().getId();

            StoreDTO store = storeService.getStoreByOwner(ownerId);
            List<StoreDTO> raters = ratingService
                .getRatersForStore(store.getId());

            Map<String, Object> response = new HashMap<>();
            response.put("store", store);
            response.put("raters", raters);
            response.put("averageRating", store.getAverageRating());

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}