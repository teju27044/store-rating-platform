package com.example.StoreRating.repository;

import com.example.StoreRating.entity.Role;
import com.example.StoreRating.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    @Query("SELECT u FROM User u WHERE " +
           "(:name IS NULL OR LOWER(u.name) LIKE LOWER(CONCAT('%',:name,'%'))) AND " +
           "(:email IS NULL OR LOWER(u.email) LIKE LOWER(CONCAT('%',:email,'%'))) AND " +
           "(:address IS NULL OR LOWER(u.address) LIKE LOWER(CONCAT('%',:address,'%'))) AND " +
           "(:role IS NULL OR u.role = :role)")
    List<User> findWithFilters(@Param("name") String name,
                               @Param("email") String email,
                               @Param("address") String address,
                               @Param("role") Role role);
}