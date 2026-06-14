package com.example.StoreRating.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
@Table(name = "ratings",
    uniqueConstraints = @UniqueConstraint(
        columnNames = {"user_id", "store_id"}
    ))
public class Rating {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne
    @JoinColumn(name = "store_id")
    private Store store;

    @Min(1) @Max(5)
    private Integer rating;

    // Getters
    public Long getId() { return id; }
    public User getUser() { return user; }
    public Store getStore() { return store; }
    public Integer getRating() { return rating; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setUser(User user) { this.user = user; }
    public void setStore(Store store) { this.store = store; }
    public void setRating(Integer rating) { this.rating = rating; }
}