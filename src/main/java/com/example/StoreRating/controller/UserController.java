package com.example.StoreRating.controller;

import com.example.StoreRating.dto.*;
import com.example.StoreRating.service.*;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    @Autowired
    private StoreService storeService;

    @Autowired
    private UserService userService;

    @Autowired
    private com.example.StoreRating.repository.UserRepository userRepository;

    // Get all stores (normal user)
    @GetMapping("/stores")
    public ResponseEntity<List<StoreDTO>> getStores(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String address,
            Authentication authentication) {

        String email = authentication.getName();
        Long userId = userRepository
            .findByEmail(email).get().getId();

        return ResponseEntity.ok(
            storeService.getAllStores(name, address, userId));
    }

    // Update password
    @PutMapping("/users/password")
    public ResponseEntity<?> updatePassword(
            @Valid @RequestBody UpdatePasswordRequest request,
            Authentication authentication) {
        try {
            String email = authentication.getName();
            String msg = userService.updatePassword(email, request);
            return ResponseEntity.ok(msg);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}