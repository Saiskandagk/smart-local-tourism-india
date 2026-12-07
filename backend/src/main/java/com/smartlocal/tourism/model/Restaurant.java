package com.smartlocal.tourism.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "restaurants")
public class Restaurant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(name = "destination_id")
    private Long destinationId;

    @Column(name = "state_name", nullable = false, length = 120)
    private String stateName;

    @Column(nullable = false, length = 150)
    private String location;

    @Column(name = "cuisine_type", nullable = false, length = 100)
    private String cuisineType;

    @Column(name = "famous_dishes", nullable = false, length = 300)
    private String famousDishes;

    @Column(name = "avg_price_for_two", nullable = false, precision = 10, scale = 2)
    private BigDecimal avgPriceForTwo;

    @Column(name = "price_range", nullable = false, length = 100)
    private String priceRange;

    @Column(name = "opening_hours", nullable = false, length = 120)
    private String openingHours;

    @Column(name = "weekly_off", nullable = false, length = 60)
    private String weeklyOff = "Open all days";

    @Column(name = "veg_only", nullable = false)
    private Boolean vegOnly = false;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Column(nullable = false)
    private Double rating = 4.7;

    public Restaurant() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public Long getDestinationId() { return destinationId; }
    public void setDestinationId(Long destinationId) { this.destinationId = destinationId; }

    public String getStateName() { return stateName; }
    public void setStateName(String stateName) { this.stateName = stateName; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getCuisineType() { return cuisineType; }
    public void setCuisineType(String cuisineType) { this.cuisineType = cuisineType; }

    public String getFamousDishes() { return famousDishes; }
    public void setFamousDishes(String famousDishes) { this.famousDishes = famousDishes; }

    public BigDecimal getAvgPriceForTwo() { return avgPriceForTwo; }
    public void setAvgPriceForTwo(BigDecimal avgPriceForTwo) { this.avgPriceForTwo = avgPriceForTwo; }

    public String getPriceRange() { return priceRange; }
    public void setPriceRange(String priceRange) { this.priceRange = priceRange; }

    public String getOpeningHours() { return openingHours; }
    public void setOpeningHours(String openingHours) { this.openingHours = openingHours; }

    public String getWeeklyOff() { return weeklyOff; }
    public void setWeeklyOff(String weeklyOff) { this.weeklyOff = weeklyOff; }

    public Boolean getVegOnly() { return vegOnly; }
    public void setVegOnly(Boolean vegOnly) { this.vegOnly = vegOnly; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public Double getRating() { return rating; }
    public void setRating(Double rating) { this.rating = rating; }
}
