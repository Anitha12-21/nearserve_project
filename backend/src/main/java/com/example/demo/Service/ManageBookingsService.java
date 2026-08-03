package com.example.demo.Service;

import java.util.List;

import com.example.demo.Entity.Bookings;

public interface ManageBookingsService {

    List<Bookings> getAllBookings();

    List<Bookings> getPendingBookings();

    List<Bookings> getCompletedBookings();

    List<Bookings> getCancelledBookings();

    Bookings getBookingById(Integer id);

    void completeBooking(Integer id);

    void cancelBooking(Integer id);

    void deleteBooking(Integer id);

}