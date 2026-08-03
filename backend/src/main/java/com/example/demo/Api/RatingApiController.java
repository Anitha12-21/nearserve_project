package com.example.demo.Api;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.Dto.DtoMapper;
import com.example.demo.Entity.Bookings;
import com.example.demo.Entity.Ratings;
import com.example.demo.Repository.BookingsRepository;
import com.example.demo.Repository.RatingsRepository;

// New REST controller supporting the React ReviewForm page. Uses the new
// RatingsRepository (a plain Spring Data JPA repository, same pattern as the
// project's existing repositories) plus the existing, unmodified
// BookingsRepository. No existing file was changed.
@RestController
@RequestMapping("/api/ratings")
public class RatingApiController {

    @Autowired
    private RatingsRepository ratingsRepository;

    @Autowired
    private BookingsRepository bookingsRepository;

    @PostMapping
    public ResponseEntity<?> add(@RequestBody Map<String, Object> body) {
        Integer bookingid = (Integer) body.get("bookingid");
        Integer rating = (Integer) body.get("rating");
        String comment = (String) body.get("comment");

        Bookings booking = bookingsRepository.findById(bookingid).orElse(null);
        if (booking == null) {
            Map<String, String> err = new HashMap<>();
            err.put("error", "Booking not found");
            return ResponseEntity.badRequest().body(err);
        }

        Ratings ratingEntity = new Ratings();
        ratingEntity.setBooking(booking);
        ratingEntity.setRating(rating);
        ratingEntity.setComment(comment);

        Ratings saved = ratingsRepository.save(ratingEntity);
        return ResponseEntity.ok(DtoMapper.toRatingDTO(saved));
    }
}
