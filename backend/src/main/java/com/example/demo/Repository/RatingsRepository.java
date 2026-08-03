package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.Entity.Ratings;

// New repository added to support the React ReviewForm feature.
// Does not alter any existing repository, entity, or business logic.
public interface RatingsRepository extends JpaRepository<Ratings, Integer> {
}
