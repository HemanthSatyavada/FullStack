package com.example.manga_reader.model;


import jakarta.validation.constraints.*;

import java.util.List;

public class RegisterUserRequest {
    @NotBlank @Size(max = 30) private String firstName;
    @NotBlank @Size(max = 20) private String lastName;
    @Email @NotBlank private String email;
    @NotBlank @Size(min = 10, max = 20) private String phone;
    @NotBlank @Size(min = 8) private String password;
    private List<String> addresses;

    public List<String> getAddresses() {
        return addresses;
    }

    public void setAddresses(List<String> addresses) {
        this.addresses = addresses;
    }

    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}

