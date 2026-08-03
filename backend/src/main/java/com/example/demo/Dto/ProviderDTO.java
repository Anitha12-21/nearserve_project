package com.example.demo.Dto;

public class ProviderDTO {
    private Integer providerid;
    private String name;
    private String email;
    private String phone;
    private String city;
    private double fee;
    private Integer experience;
    private String status;
    private Integer categoryid;
    private String categoryName;

    public ProviderDTO() {
    }

    public ProviderDTO(Integer providerid, String name, String email, String phone, String city,
                        double fee, Integer experience, String status, Integer categoryid, String categoryName) {
        this.providerid = providerid;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.city = city;
        this.fee = fee;
        this.experience = experience;
        this.status = status;
        this.categoryid = categoryid;
        this.categoryName = categoryName;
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
        this.name = name;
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

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Integer getCategoryid() {
        return categoryid;
    }

    public void setCategoryid(Integer categoryid) {
        this.categoryid = categoryid;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }
}
