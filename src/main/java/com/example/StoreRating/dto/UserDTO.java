package com.example.StoreRating.dto;

public class UserDTO {
    private Long id;
    private String name;
    private String email;
    private String address;
    private String role;
    private Double storeRating;

    // Getters
    public Long getId() { return id; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getAddress() { return address; }
    public String getRole() { return role; }
    public Double getStoreRating() { return storeRating; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setEmail(String email) { this.email = email; }
    public void setAddress(String address) { this.address = address; }
    public void setRole(String role) { this.role = role; }
    public void setStoreRating(Double storeRating) { this.storeRating = storeRating; }
}