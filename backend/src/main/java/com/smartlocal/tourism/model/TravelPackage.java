package com.smartlocal.tourism.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "travel_packages")
public class TravelPackage {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 160)
    private String title;

    @Column(name = "destination_id")
    private Long destinationId;

    @Column(name = "state_name", nullable = false, length = 120)
    private String stateName;

    @Column(nullable = false, length = 60)
    private String duration;

    @Column(name = "days_count", nullable = false)
    private Integer daysCount = 3;

    @Column(name = "price_per_person", nullable = false, precision = 10, scale = 2)
    private BigDecimal pricePerPerson;

    @Column(nullable = false, length = 180)
    private String accommodation;

    @Column(length = 320)
    private String highlights;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String itinerary;

    @Column(nullable = false, length = 320)
    private String includes;

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Column(name = "max_group_size", nullable = false)
    private Integer maxGroupSize = 12;

    @Column(nullable = false)
    private Boolean trending = true;

    @Column(nullable = false)
    private Double rating = 4.8;

    public TravelPackage() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public Long getDestinationId() { return destinationId; }
    public void setDestinationId(Long destinationId) { this.destinationId = destinationId; }

    public String getStateName() { return stateName; }
    public void setStateName(String stateName) { this.stateName = stateName; }

    public String getDuration() { return duration; }
    public void setDuration(String duration) { this.duration = duration; }

    public Integer getDaysCount() { return daysCount; }
    public void setDaysCount(Integer daysCount) { this.daysCount = daysCount; }

    public BigDecimal getPricePerPerson() { return pricePerPerson; }
    public void setPricePerPerson(BigDecimal pricePerPerson) { this.pricePerPerson = pricePerPerson; }

    public String getAccommodation() { return accommodation; }
    public void setAccommodation(String accommodation) { this.accommodation = accommodation; }

    public String getHighlights() { return highlights; }
    public void setHighlights(String highlights) { this.highlights = highlights; }

    public String getItinerary() { return itinerary; }
    public void setItinerary(String itinerary) { this.itinerary = itinerary; }

    public String getIncludes() { return includes; }
    public void setIncludes(String includes) { this.includes = includes; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public Integer getMaxGroupSize() { return maxGroupSize; }
    public void setMaxGroupSize(Integer maxGroupSize) { this.maxGroupSize = maxGroupSize; }

    public Boolean getTrending() { return trending; }
    public void setTrending(Boolean trending) { this.trending = trending; }

    public Double getRating() { return rating; }
    public void setRating(Double rating) { this.rating = rating; }
}
