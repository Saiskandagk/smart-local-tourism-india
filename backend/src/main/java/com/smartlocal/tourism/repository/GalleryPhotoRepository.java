package com.smartlocal.tourism.repository;

import com.smartlocal.tourism.model.GalleryPhoto;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GalleryPhotoRepository extends JpaRepository<GalleryPhoto, Long> {
    List<GalleryPhoto> findByCategoryIgnoreCase(String category);
    List<GalleryPhoto> findByStateNameIgnoreCase(String stateName);
}
