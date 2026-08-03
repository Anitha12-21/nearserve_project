package com.example.demo.Api;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.Dto.BookingDTO;
import com.example.demo.Dto.DtoMapper;
import com.example.demo.Entity.Bookings;
import com.example.demo.Entity.Customer;
import com.example.demo.Entity.Provider;
import com.example.demo.Repository.BookingsRepository;
import com.example.demo.Repository.CustomerRepository;
import com.example.demo.Repository.ProviderRepository;
import com.example.demo.Service.BookingsService;
import com.example.demo.Service.ManageBookingsService;

// New REST layer wrapping the existing BookingsService / ManageBookingsService.
// Those services (and the repositories they use) are completely untouched.
// The only new persistence operation added here is "accept", which the
// existing ManageBookingsService did not expose; it is implemented with the
// existing, unmodified BookingsRepository (a plain Spring Data JPA repository).
@RestController
@RequestMapping("/api/bookings")
public class BookingApiController {

    @Autowired
    private BookingsService bookingsService;

    @Autowired
    private ManageBookingsService manageBookingsService;

    @Autowired
    private BookingsRepository bookingsRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private ProviderRepository providerRepository;

    // Customer creates a booking
    @PostMapping
    public ResponseEntity<?> create(@RequestBody Map<String, Object> body) {
        Integer custid = (Integer) body.get("custid");
        Integer providerid = (Integer) body.get("providerid");
        String bookingdate = (String) body.get("bookingdate");
        String problemdes = (String) body.get("problemdes");

        Customer customer = customerRepository.findById(custid).orElse(null);
        Provider provider = providerRepository.findById(providerid).orElse(null);

        if (customer == null || provider == null) {
            Map<String, String> err = new HashMap<>();
            err.put("error", "Invalid customer or provider");
            return ResponseEntity.badRequest().body(err);
        }

        Bookings booking = new Bookings();
        booking.setCustomer(customer);
        booking.setProvider(provider);
        booking.setBookingdate(java.time.LocalDate.parse(bookingdate));
        booking.setProblemdes(problemdes);
        booking.setStatus("Pending");

        Bookings saved = bookingsService.saveBooking(booking);
        return ResponseEntity.ok(DtoMapper.toBookingDTO(saved));
    }

    @GetMapping("/customer/{custid}")
    public List<BookingDTO> byCustomer(@PathVariable Integer custid) {
        return bookingsService.getBookingsByCustomer(custid).stream()
                .map(DtoMapper::toBookingDTO)
                .toList();
    }

    @GetMapping("/provider/{providerid}")
    public List<BookingDTO> byProvider(@PathVariable Integer providerid) {
        Provider provider = providerRepository.findById(providerid).orElse(null);
        return bookingsService.getBookingsByProvider(provider).stream()
                .map(DtoMapper::toBookingDTO)
                .toList();
    }

    // ---- Admin: manage bookings ----

    @GetMapping
    public List<BookingDTO> all() {
        return manageBookingsService.getAllBookings().stream()
                .map(DtoMapper::toBookingDTO)
                .toList();
    }

    @GetMapping("/pending")
    public List<BookingDTO> pending() {
        return manageBookingsService.getPendingBookings().stream()
                .map(DtoMapper::toBookingDTO)
                .toList();
    }

    @GetMapping("/completed")
    public List<BookingDTO> completed() {
        return manageBookingsService.getCompletedBookings().stream()
                .map(DtoMapper::toBookingDTO)
                .toList();
    }

    @GetMapping("/cancelled")
    public List<BookingDTO> cancelled() {
        return manageBookingsService.getCancelledBookings().stream()
                .map(DtoMapper::toBookingDTO)
                .toList();
    }

    @GetMapping("/{id}")
    public BookingDTO byId(@PathVariable Integer id) {
        return DtoMapper.toBookingDTO(manageBookingsService.getBookingById(id));
    }

    @PutMapping("/{id}/complete")
    public ResponseEntity<?> complete(@PathVariable Integer id) {
        manageBookingsService.completeBooking(id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{id}/cancel")
    public ResponseEntity<?> cancel(@PathVariable Integer id) {
        manageBookingsService.cancelBooking(id);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Integer id) {
        manageBookingsService.deleteBooking(id);
        return ResponseEntity.ok().build();
    }

    // ---- Provider: accept / reject a booking request ----
    // New action, not previously exposed by ManageBookingsService.

    @PutMapping("/{id}/accept")
    public ResponseEntity<?> accept(@PathVariable Integer id) {
        Bookings booking = bookingsRepository.findById(id).orElse(null);
        if (booking == null) {
            return ResponseEntity.notFound().build();
        }
        booking.setStatus("Accepted");
        bookingsRepository.save(booking);
        return ResponseEntity.ok(DtoMapper.toBookingDTO(booking));
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<?> providerReject(@PathVariable Integer id) {
        Bookings booking = bookingsRepository.findById(id).orElse(null);
        if (booking == null) {
            return ResponseEntity.notFound().build();
        }
        booking.setStatus("Cancelled");
        bookingsRepository.save(booking);
        return ResponseEntity.ok(DtoMapper.toBookingDTO(booking));
    }
}
