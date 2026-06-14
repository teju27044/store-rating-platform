package com.example.StoreRating.dto;

import jakarta.validation.constraints.Pattern;

public class UpdatePasswordRequest {

    private String oldPassword;

    @Pattern(
        regexp = "^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$",
        message = "Password: 8-16 chars, one uppercase, one special character"
    )
    private String newPassword;

    // Getters
    public String getOldPassword() { return oldPassword; }
    public String getNewPassword() { return newPassword; }

    // Setters
    public void setOldPassword(String oldPassword) { this.oldPassword = oldPassword; }
    public void setNewPassword(String newPassword) { this.newPassword = newPassword; }
}