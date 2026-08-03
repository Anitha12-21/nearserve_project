package com.example.demo.Dto;

import java.time.LocalDate;

public class BookingDTO {
    private Integer bookingid;
    private LocalDate bookingdate;
    private String status;
    private String problemdes;
    private CustomerDTO customer;
    private ProviderDTO provider;
    private RatingDTO rating;

    public BookingDTO() {
    }

    public BookingDTO(Integer bookingid, LocalDate bookingdate, String status, String problemdes,
                       CustomerDTO customer, ProviderDTO provider, RatingDTO rating) {
        this.bookingid = bookingid;
        this.bookingdate = bookingdate;
        this.status = status;
        this.problemdes = problemdes;
        this.customer = customer;
        this.provider = provider;
        this.rating = rating;
    }

    public Integer getBookingid() {
        return bookingid;
    }

    public void setBookingid(Integer bookingid) {
        this.bookingid = bookingid;
    }

    public LocalDate getBookingdate() {
        return bookingdate;
    }

    public void setBookingdate(LocalDate bookingdate) {
        this.bookingdate = bookingdate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getProblemdes() {
        return problemdes;
    }

    public void setProblemdes(String problemdes) {
        this.problemdes = problemdes;
    }

    public CustomerDTO getCustomer() {
        return customer;
    }

    public void setCustomer(CustomerDTO customer) {
        this.customer = customer;
    }

    public ProviderDTO getProvider() {
        return provider;
    }

    public void setProvider(ProviderDTO provider) {
        this.provider = provider;
    }

    public RatingDTO getRating() {
        return rating;
    }

    public void setRating(RatingDTO rating) {
        this.rating = rating;
    }
}
