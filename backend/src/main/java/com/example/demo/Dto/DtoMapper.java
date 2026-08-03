package com.example.demo.Dto;

import com.example.demo.Entity.Bookings;
import com.example.demo.Entity.Categories;
import com.example.demo.Entity.Customer;
import com.example.demo.Entity.Provider;
import com.example.demo.Entity.Ratings;

// Helper class only, used by the new REST (Api) controllers to convert entities
// into flat DTOs for JSON responses. Does not modify any entity, service, or
// repository class.
public class DtoMapper {

    public static CategoryDTO toCategoryDTO(Categories c) {
        if (c == null) return null;
        return new CategoryDTO(c.getCategoryid(), c.getCategory());
    }

    public static CustomerDTO toCustomerDTO(Customer c) {
        if (c == null) return null;
        return new CustomerDTO(c.getCustid(), c.getCustname(), c.getEmail(), c.getPhone(), c.getCity());
    }

    public static ProviderDTO toProviderDTO(Provider p) {
        if (p == null) return null;
        Integer catId = p.getCategory() != null ? p.getCategory().getCategoryid() : null;
        String catName = p.getCategory() != null ? p.getCategory().getCategory() : null;
        return new ProviderDTO(p.getProviderid(), p.getName(), p.getEmail(), p.getPhone(), p.getCity(),
                p.getFee(), p.getExperience(), p.getStatus(), catId, catName);
    }

    public static RatingDTO toRatingDTO(Ratings r) {
        if (r == null) return null;
        Integer bookingId = r.getBooking() != null ? r.getBooking().getBookingid() : null;
        return new RatingDTO(r.getReviewid(), bookingId, r.getRating(), r.getComment());
    }

    public static BookingDTO toBookingDTO(Bookings b) {
        if (b == null) return null;
        return new BookingDTO(b.getBookingid(), b.getBookingdate(), b.getStatus(), b.getProblemdes(),
                toCustomerDTO(b.getCustomer()), toProviderDTO(b.getProvider()), toRatingDTO(b.getReview()));
    }
}
