package com.example.StoreRating.service;

import com.example.StoreRating.dto.*;
import com.example.StoreRating.entity.Role;
import com.example.StoreRating.entity.User;
import com.example.StoreRating.repository.RatingRepository;
import com.example.StoreRating.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RatingRepository ratingRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // Admin - add any user
    public String addUser(SignupRequest request, String role) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setAddress(request.getAddress());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(Role.valueOf(role));

        userRepository.save(user);
        return "User added successfully";
    }

    // Get all users with filters
    public List<UserDTO> getAllUsers(String name, String email,
                                     String address, String role) {
        Role roleEnum = null;
        if (role != null && !role.isEmpty()) {
            roleEnum = Role.valueOf(role);
        }

        return userRepository
            .findWithFilters(name, email, address, roleEnum)
            .stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    // Get user by id
    public UserDTO getUserById(Long id) {
        User user = userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("User not found"));
        return convertToDTO(user);
    }

    // Update password
    public String updatePassword(String email,
                                  UpdatePasswordRequest request) {
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(
                request.getOldPassword(), user.getPassword())) {
            throw new RuntimeException("Old password is incorrect");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
        return "Password updated successfully";
    }

    // Admin dashboard counts
    public long getTotalUsers() {
        return userRepository.count();
    }

    private UserDTO convertToDTO(User user) {
        UserDTO dto = new UserDTO();
        dto.setId(user.getId());
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setAddress(user.getAddress());
        dto.setRole(user.getRole().name());

        // If store owner, get their store rating
        if (user.getRole() == Role.STORE_OWNER) {
            // will be set from StoreService if needed
        }

        return dto;
    }
}