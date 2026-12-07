package com.smartlocal.tourism.dto;

public class AuthResponse {
    private String token;
    private Long id;
    private String fullName;
    private String email;
    private String phone;
    private String city;
    private String role;

    public AuthResponse(String token, Long id, String fullName, String email, String phone, String city, String role) {
        this.token = token;
        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.phone = phone;
        this.city = city;
        this.role = role;
    }

    public String getToken() { return token; }
    public Long getId() { return id; }
    public String getFullName() { return fullName; }
    public String getEmail() { return email; }
    public String getPhone() { return phone; }
    public String getCity() { return city; }
    public String getRole() { return role; }
}
