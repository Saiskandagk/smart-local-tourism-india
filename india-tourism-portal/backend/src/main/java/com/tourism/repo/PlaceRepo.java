package com.tourism.repo;
import com.tourism.model.Place;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.List;
public interface PlaceRepo extends JpaRepository<Place,Long> {
  @Query("select p from Place p where (:q is null or lower(p.name) like lower(concat('%',:q,'%')) or lower(p.areaName) like lower(concat('%',:q,'%'))) and (:cat is null or p.category=:cat) and (:region is null or p.region=:region) and (:area is null or p.areaName=:area) order by p.name")
  List<Place> search(@Param("q") String q,@Param("cat") String cat,@Param("region") String region,@Param("area") String area);
}
