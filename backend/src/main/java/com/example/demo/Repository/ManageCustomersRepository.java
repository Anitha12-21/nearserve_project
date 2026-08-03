package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.Entity.Customer;

public interface ManageCustomersRepository extends JpaRepository<Customer, Integer> {

}