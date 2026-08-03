package com.example.demo.ServiceImpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.Entity.Bookings;
import com.example.demo.Repository.ManageBookingsRepository;
import com.example.demo.Service.ManageBookingsService;

@Service
public class ManageBookingsServiceImpl implements ManageBookingsService {

    @Autowired
    private ManageBookingsRepository repo;

    @Override
    public List<Bookings> getAllBookings() {
        return repo.findAll();
    }

    @Override
    public List<Bookings> getPendingBookings() {
        return repo.findByStatus("Pending");
    }

    @Override
    public List<Bookings> getCompletedBookings() {
        return repo.findByStatus("Completed");
    }

    @Override
    public List<Bookings> getCancelledBookings() {
        return repo.findByStatus("Cancelled");
    }

    @Override
    public Bookings getBookingById(Integer id) {
        return repo.findById(id).orElse(null);
    }

    @Override
    public void completeBooking(Integer id) {

        Bookings booking = repo.findById(id).orElse(null);

        if (booking != null) {
            booking.setStatus("Completed");
            repo.save(booking);
        }

    }

    @Override
    public void cancelBooking(Integer id) {

        Bookings booking = repo.findById(id).orElse(null);

        if (booking != null) {
            booking.setStatus("Cancelled");
            repo.save(booking);
        }

    }

    @Override
    public void deleteBooking(Integer id) {

        repo.deleteById(id);

    }

}