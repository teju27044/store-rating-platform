package com.example.StoreRating.dto;

import jakarta.validation.constraints.*;

public class SignupRequest {

    @Size(min = 20, max = 60, message = "Name must be 20-60 characters")
    @NotBlank
    private String name;

    @Email(message = "Invalid email")
    @NotBlank
    private String email;

    @Size(max = 400, message = "Address max 400 characters")
    private String address;

    @Pattern(
        regexp = "^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$",
        message = "Password: 8-16 chars, one uppercase, one special character"
    )
    private String password;

    // Getters
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getAddress() { return address; }
    public String getPassword() { return password; }

    // Setters
    public void setName(String name) { this.name = name; }
    public void setEmail(String email) { this.email = email; }
    public void setAddress(String address) { this.address = address; }
    public void setPassword(String password) { this.password = password; }
}