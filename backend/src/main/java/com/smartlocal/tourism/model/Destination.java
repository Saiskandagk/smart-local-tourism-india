package com.smartlocal.tourism.model;

import jakarta.persistence.*;

@Entity
@Table(name = "tourist_places")
public class Destination {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 140)
    private String name;

    @Column(nullable = false, unique = true, length = 140)
    private String slug;

    @Column(nullable = false, length = 90)
    private String city;

    @Column(name = "state_name", nullable = false, length = 120)
    private String stateName;

    @Column(name = "territory_type", nullable = false, length = 25)
    private String territoryType = "STATE";

    @Column(nullable = false, length = 40)
    private String region;

    @Column(nullable = false, length = 60)
    private String category;

    @Column(name = "short_description", nullable = false, length = 320)
    private String shortDescription;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(name = "image_url", nullable = false, length = 500)
    private String imageUrl;

    @Column(name = "location_address", nullable = false, length = 255)
    private String locationAddress;

    @Column(nullable = false)
    private Double latitude;

    @Column(nullable = false)
    private Double longitude;

    @Column(name = "adult_entry_fee", nullable = false, length = 80)
    private String adultEntryFee = "Verify on official portal";

    @Column(name = "child_entry_fee", nullable = false, length = 80)
    private String childEntryFee = "Verify on official portal";

    @Column(name = "foreign_entry_fee", nullable = false, length = 80)
    private String foreignEntryFee = "Verify on official portal";

    @Column(name = "opening_time", nullable = false, length = 50)
    private String openingTime;

    @Column(name = "closing_time", nullable = false, length = 50)
    private String closingTime;

    @Column(name = "weekly_holiday", nullable = false, length = 100)
    private String weeklyHoliday;

    @Column(name = "special_ticket_info", length = 300)
    private String specialTicketInfo;

    @Column(name = "best_season", length = 80)
    private String bestSeason;

    @Column(name = "is_popular", nullable = false)
    private Boolean isPopular = true;

    @Column(name = "is_sample_data", nullable = false)
    private Boolean isSampleData = true;

    @Column(name = "average_rating", nullable = false)
    private Double averageRating = 4.6;

    @Column(name = "review_count", nullable = false)
    private Integer reviewCount = 0;

    @Column(name = "state_id")
    private Long stateId;

    @Column(name = "ut_id")
    private Long utId;

    public Destination() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getStateName() { return stateName; }
    public void setStateName(String stateName) { this.stateName = stateName; }

    public String getTerritoryType() { return territoryType; }
    public void setTerritoryType(String territoryType) { this.territoryType = territoryType; }

    public String getRegion() { return region; }
    public void setRegion(String region) { this.region = region; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getShortDescription() { return shortDescription; }
    public void setShortDescription(String shortDescription) { this.shortDescription = shortDescription; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public String getLocationAddress() { return locationAddress; }
    public void setLocationAddress(String locationAddress) { this.locationAddress = locationAddress; }

    public Double getLatitude() { return latitude; }
    public void setLatitude(Double latitude) { this.latitude = latitude; }

    public Double getLongitude() { return longitude; }
    public void setLongitude(Double longitude) { this.longitude = longitude; }

    public String getAdultEntryFee() { return adultEntryFee; }
    public void setAdultEntryFee(String adultEntryFee) { this.adultEntryFee = adultEntryFee; }

    public String getChildEntryFee() { return childEntryFee; }
    public void setChildEntryFee(String childEntryFee) { this.childEntryFee = childEntryFee; }

    public String getForeignEntryFee() { return foreignEntryFee; }
    public void setForeignEntryFee(String foreignEntryFee) { this.foreignEntryFee = foreignEntryFee; }

    public String getOpeningTime() { return openingTime; }
    public void setOpeningTime(String openingTime) { this.openingTime = openingTime; }

    public String getClosingTime() { return closingTime; }
    public void setClosingTime(String closingTime) { this.closingTime = closingTime; }

    public String getWeeklyHoliday() { return weeklyHoliday; }
    public void setWeeklyHoliday(String weeklyHoliday) { this.weeklyHoliday = weeklyHoliday; }

    public String getSpecialTicketInfo() { return specialTicketInfo; }
    public void setSpecialTicketInfo(String specialTicketInfo) { this.specialTicketInfo = specialTicketInfo; }

    public String getBestSeason() { return bestSeason; }
    public void setBestSeason(String bestSeason) { this.bestSeason = bestSeason; }

    public Boolean getIsPopular() { return isPopular; }
    public void setIsPopular(Boolean isPopular) { this.isPopular = isPopular; }

    public Boolean getIsSampleData() { return isSampleData; }
    public void setIsSampleData(Boolean isSampleData) { this.isSampleData = isSampleData; }

    public Double getAverageRating() { return averageRating; }
    public void setAverageRating(Double averageRating) { this.averageRating = averageRating; }

    public Integer getReviewCount() { return reviewCount; }
    public void setReviewCount(Integer reviewCount) { this.reviewCount = reviewCount; }

    public Long getStateId() { return stateId; }
    public void setStateId(Long stateId) { this.stateId = stateId; }

    public Long getUtId() { return utId; }
    public void setUtId(Long utId) { this.utId = utId; }
}
