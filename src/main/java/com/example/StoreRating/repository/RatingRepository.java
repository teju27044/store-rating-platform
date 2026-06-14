package com.example.StoreRating.repository;

import com.example.StoreRating.entity.Rating;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface RatingRepository extends JpaRepository<Rating, Long> {

    Optional<Rating> findByUserIdAndStoreId(Long userId, Long storeId);

    List<Rating> findByStoreId(Long storeId);

    List<Rating> findByUserId(Long userId);

    @Query("SELECT AVG(r.rating) FROM Rating r WHERE r.store.id = :storeId")
    Double findAverageRatingByStoreId(@Param("storeId") Long storeId);

    Long countByStoreId(Long storeId);
}