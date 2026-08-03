package com.example.demo.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.Entity.Provider;

public interface ProviderRepository extends JpaRepository<Provider,Integer>{

    Provider findByEmail(String email);

    List<Provider> findByCategory_Categoryid(Integer categoryid);

}