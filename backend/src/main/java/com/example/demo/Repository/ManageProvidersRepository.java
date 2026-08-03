package com.example.demo.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.Entity.Provider;

public interface ManageProvidersRepository extends JpaRepository<Provider, Integer>{
	List<Provider> findByStatus(String status);

}
