package com.smartlocal.tourism.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public class ReviewRequest {
    @NotNull(message = "Destination ID is required")
    private Long destinationId;

    @NotNull(message = "Rating is required")
    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer rating;

    @Size(max = 150)
    private String title;

    @NotBlank(message = "Review comment is required")
    @Size(min = 5, max = 1500, message = "Comment must be 5 to 1500 characters")
    private String comment;

    private String photoUrl;
    private LocalDate visitDate;

    public Long getDestinationId() { return destinationId; }
    public void setDestinationId(Long destinationId) { this.destinationId = destinationId; }

    public Integer getRating() { return rating; }
    public void setRating(Integer rating) { this.rating = rating; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }

    public String getPhotoUrl() { return photoUrl; }
    public void setPhotoUrl(String photoUrl) { this.photoUrl = photoUrl; }

    public LocalDate getVisitDate() { return visitDate; }
    public void setVisitDate(LocalDate visitDate) { this.visitDate = visitDate; }
}
