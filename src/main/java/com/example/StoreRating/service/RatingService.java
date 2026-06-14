package com.example.StoreRating.service;

import com.example.StoreRating.dto.StoreDTO;
import com.example.StoreRating.entity.*;
import com.example.StoreRating.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class RatingService {

    @Autowired
    private RatingRepository ratingRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StoreRepository storeRepository;

    // Submit new rating
    public String submitRating(Long userId, Long storeId, Integer rating) {
        if (ratingRepository
                .findByUserIdAndStoreId(userId, storeId).isPresent()) {
            throw new RuntimeException(
                "Rating exists. Use update instead.");
        }

        User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found"));
        Store store = storeRepository.findById(storeId)
            .orElseThrow(() -> new RuntimeException("Store not found"));

        Rating r = new Rating();
        r.setUser(user);
        r.setStore(store);
        r.setRating(rating);
        ratingRepository.save(r);

        return "Rating submitted successfully";
    }

    // Update existing rating
    public String updateRating(Long userId, Long storeId, Integer rating) {
        Rating r = ratingRepository
            .findByUserIdAndStoreId(userId, storeId)
            .orElseThrow(() ->
                new RuntimeException("No rating found to update"));

        r.setRating(rating);
        ratingRepository.save(r);
        return "Rating updated successfully";
    }

    // Owner - get all raters for their store
    public List<StoreDTO> getRatersForStore(Long storeId) {
        return ratingRepository.findByStoreId(storeId)
            .stream()
            .map(r -> {
                StoreDTO dto = new StoreDTO();
                dto.setId(r.getUser().getId());
                dto.setName(r.getUser().getName());
                dto.setUserRating(r.getRating());
                return dto;
            })
            .collect(Collectors.toList());
    }

    public long getTotalRatings() {
        return ratingRepository.count();
    }
}