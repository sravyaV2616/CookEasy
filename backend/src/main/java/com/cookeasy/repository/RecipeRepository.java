package com.cookeasy.repository;

import com.cookeasy.model.Recipe; // Make sure your Recipe entity package is correctly imported
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RecipeRepository extends JpaRepository<Recipe, Long> {
    // Custom query methods can be defined here if needed
}