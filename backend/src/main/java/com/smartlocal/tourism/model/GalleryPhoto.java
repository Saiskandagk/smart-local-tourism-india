package com.smartlocal.tourism.model;

import jakarta.persistence.*;

@Entity
@Table(name = "gallery")
public class GalleryPhoto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(nullable = false, length = 80)
    private String category;

    @Column(name = "state_name", nullable = false, length = 120)
    private String stateName;

    @Column(nullable = false, length = 120)
    private String location;

    @Column(name = "destination_id")
    private Long destinationId;

    @Column(length = 300)
    private String caption;

    @Column(name = "image_url", nullable = false, length = 500)
    private String imageUrl;

    public GalleryPhoto() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getStateName() { return stateName; }
    public void setStateName(String stateName) { this.stateName = stateName; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public Long getDestinationId() { return destinationId; }
    public void setDestinationId(Long destinationId) { this.destinationId = destinationId; }

    public String getCaption() { return caption; }
    public void setCaption(String caption) { this.caption = caption; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
}
