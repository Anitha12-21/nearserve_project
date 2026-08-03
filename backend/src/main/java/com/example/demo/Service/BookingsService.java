package com.example.demo.Service;

import java.util.List;

import com.example.demo.Entity.Bookings;
import com.example.demo.Entity.Provider;

public interface BookingsService {

    Bookings saveBooking(Bookings booking);

    List<Bookings> getBookingsByCustomer(Integer custid);

    List<Bookings> getBookingsByProvider(Provider provider);
}