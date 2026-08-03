package com.example.demo.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.Entity.Bookings;

public interface ManageBookingsRepository extends JpaRepository<Bookings, Integer> {

    List<Bookings> findByStatus(String status);

}