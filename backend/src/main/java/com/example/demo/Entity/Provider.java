package com.example.demo.Entity;

import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;

@Entity
public class Provider {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer providerid;

    private String name;
    private String email;
    private String phone;
    private String password;
    private String city;
    private double fee;
    private Integer experience;
    private String status;

    // Many Providers -> One Category
    @ManyToOne
    @JoinColumn(name = "categoryid")
    private Categories category;

    // One Provider -> Many Bookings
    @OneToMany(mappedBy = "provider", cascade = CascadeType.ALL)
    private List<Bookings> bookings;

    public Provider() {
    }

    public Provider(Integer providerid, String name, String email, String phone,
                    String password, String city, double fee, Integer experience,
                    Categories category, String status, List<Bookings> bookings) {
        this.providerid = providerid;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.password = password;
        this.city = city;
        this.fee = fee;
        this.experience = experience;
        this.category = category;
        this.status = status;
        this.bookings = bookings;
    }

    public Integer getProviderid() {
        return providerid;
    }

    public void setProviderid(Integer providerid) {
        this.providerid = providerid;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name=name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public double getFee() {
        return fee;
    }

    public void setFee(double fee) {
        this.fee = fee;
    }

    public Integer getExperience() {
        return experience;
    }

    public void setExperience(Integer experience) {
        this.experience = experience;
    }

    public Categories getCategory() {
        return category;
    }

    public void setCategory(Categories category) {
        this.category = category;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public List<Bookings> getBookings() {
        return bookings;
    }

    public void setBookings(List<Bookings> bookings) {
        this.bookings = bookings;
    }
}