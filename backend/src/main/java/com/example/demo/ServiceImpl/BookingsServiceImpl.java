package com.example.demo.ServiceImpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.Entity.Bookings;
import com.example.demo.Entity.Provider;
import com.example.demo.Repository.BookingsRepository;
import com.example.demo.Service.BookingsService;

@Service
public class BookingsServiceImpl implements BookingsService {

    @Autowired
    private BookingsRepository repo;

    @Override
    public Bookings saveBooking(Bookings booking) {
        return repo.save(booking);
    }

    @Override
    public List<Bookings> getBookingsByCustomer(Integer custid) {
        return repo.findByCustomer_Custid(custid);
    }

    @Override
    public List<Bookings> getBookingsByProvider(Provider provider) {
        return repo.findByProvider(provider);
    }
}