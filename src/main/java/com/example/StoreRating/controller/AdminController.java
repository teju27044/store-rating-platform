package com.example.StoreRating.controller;

import com.example.StoreRating.dto.*;
import com.example.StoreRating.service.*;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    @Autowired
    private UserService userService;

    @Autowired
    private StoreService storeService;

    @Autowired
    private RatingService ratingService;

    // Dashboard stats
    @GetMapping("/dashboard")
    public ResponseEntity<?> getDashboard() {
        Map<String, Long> stats = new HashMap<>();
        stats.put("totalUsers", userService.getTotalUsers());
        stats.put("totalStores", storeService.getTotalStores());
        stats.put("totalRatings", ratingService.getTotalRatings());
        return ResponseEntity.ok(stats);
    }

    // Add user (admin/normal/store owner)
    @PostMapping("/users")
    public ResponseEntity<?> addUser(
            @Valid @RequestBody SignupRequest request,
            @RequestParam(defaultValue = "USER") String role) {
        try {
            String msg = userService.addUser(request, role);
            return ResponseEntity.ok(msg);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Get all users with filters
    @GetMapping("/users")
    public ResponseEntity<List<UserDTO>> getUsers(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String email,
            @RequestParam(required = false) String address,
            @RequestParam(required = false) String role) {
        return ResponseEntity.ok(
            userService.getAllUsers(name, email, address, role));
    }

    // Get user by id
    @GetMapping("/users/{id}")
    public ResponseEntity<?> getUserById(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(userService.getUserById(id));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Add store
    @PostMapping("/stores")
    public ResponseEntity<?> addStore(
            @RequestBody StoreDTO request,
            @RequestParam(required = false) Long ownerId) {
        try {
            String msg = storeService.addStore(request, ownerId);
            return ResponseEntity.ok(msg);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Get all stores with filters
    @GetMapping("/stores")
    public ResponseEntity<List<StoreDTO>> getStores(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String address) {
        return ResponseEntity.ok(
            storeService.getAllStores(name, address, null));
    }
}