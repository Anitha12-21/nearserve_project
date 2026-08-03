package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.Entity.Admin;
import com.example.demo.Entity.Categories;

public interface AdminDashboardRepository extends JpaRepository<Categories, Integer>{
	Categories findByCategory(String catname);
}
