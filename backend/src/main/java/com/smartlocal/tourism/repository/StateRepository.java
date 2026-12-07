package com.smartlocal.tourism.repository;

import com.smartlocal.tourism.model.State;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StateRepository extends JpaRepository<State, Long> {
    List<State> findByRegionIgnoreCase(String region);
}
