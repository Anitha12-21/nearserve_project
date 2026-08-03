package com.example.demo.Entity;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;

@Entity
public class Bookings {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer bookingid;

    // Many Bookings -> One Customer
    @ManyToOne
    @JoinColumn(name = "custid")
    private Customer customer;

    // Many Bookings -> One Provider
    @ManyToOne
    @JoinColumn(name = "providerid")
    private Provider provider;

    private LocalDate bookingdate;

    private String status;

    private String problemdes;

    // One Booking -> One Review
    @OneToOne(mappedBy = "booking")
    private Ratings rating;

    public Bookings() {
    }

    public Bookings(Integer bookingid, Customer customer, Provider provider,
                    LocalDate bookingdate, String status,
                    String problemdes, Ratings rating) {
        this.bookingid = bookingid;
        this.customer = customer;
        this.provider = provider;
        this.bookingdate = bookingdate;
        this.status = status;
        this.problemdes = problemdes;
        this.rating = rating;
    }

    public Integer getBookingid() {
        return bookingid;
    }

    public void setBookingid(Integer bookingid) {
        this.bookingid = bookingid;
    }

    public Customer getCustomer() {
        return customer;
    }

    public void setCustomer(Customer customer) {
        this.customer = customer;
    }

    public Provider getProvider() {
        return provider;
    }

    public void setProvider(Provider provider) {
        this.provider = provider;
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

    public Ratings getReview() {
        return rating;
    }

    public void setReview(Ratings review) {
        this.rating = review;
    }
}