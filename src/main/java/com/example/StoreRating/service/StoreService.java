package com.example.StoreRating.service;

import com.example.StoreRating.dto.StoreDTO;
import com.example.StoreRating.entity.Store;
import com.example.StoreRating.entity.User;
import com.example.StoreRating.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class StoreService {

    @Autowired
    private StoreRepository storeRepository;

    @Autowired
    private RatingRepository ratingRepository;

    @Autowired
    private UserRepository userRepository;

    // Admin - add store
    public String addStore(StoreDTO request, Long ownerId) {
        Store store = new Store();
        store.setName(request.getName());
        store.setEmail(request.getEmail());
        store.setAddress(request.getAddress());

        if (ownerId != null) {
            User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new RuntimeException("Owner not found"));
            store.setOwner(owner);
        }

        storeRepository.save(store);
        return "Store added successfully";
    }

    // Get all stores with filters + user rating
    public List<StoreDTO> getAllStores(String name,
                                       String address, Long userId) {
        return storeRepository.findWithFilters(name, address)
            .stream()
            .map(store -> convertToDTO(store, userId))
            .collect(Collectors.toList());
    }

    // Get store by owner
    public StoreDTO getStoreByOwner(Long ownerId) {
        Store store = storeRepository.findByOwnerId(ownerId)
            .orElseThrow(() -> new RuntimeException("Store not found"));
        return convertToDTO(store, null);
    }

    public long getTotalStores() {
        return storeRepository.count();
    }

    private StoreDTO convertToDTO(Store store, Long userId) {
        StoreDTO dto = new StoreDTO();
        dto.setId(store.getId());
        dto.setName(store.getName());
        dto.setEmail(store.getEmail());
        dto.setAddress(store.getAddress());

        // Average rating
        Double avg = ratingRepository
            .findAverageRatingByStoreId(store.getId());
        dto.setAverageRating(avg != null ?
            Math.round(avg * 10.0) / 10.0 : 0.0);

        // User's own rating
        if (userId != null) {
            ratingRepository
                .findByUserIdAndStoreId(userId, store.getId())
                .ifPresent(r -> dto.setUserRating(r.getRating()));
        }

        return dto;
    }
}