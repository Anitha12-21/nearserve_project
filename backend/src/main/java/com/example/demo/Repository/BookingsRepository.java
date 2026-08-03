package com.example.demo.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.Entity.Bookings;
import com.example.demo.Entity.Customer;
import com.example.demo.Entity.Provider;

public interface BookingsRepository extends JpaRepository<Bookings,Integer>{

    List<Bookings> findByCustomer_Custid(Integer custid);

    List<Bookings> findByProvider(Provider provider);

}