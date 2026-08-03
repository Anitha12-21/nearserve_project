package com.example.demo.Dto;

public class CustomerDTO {
    private Integer custid;
    private String custname;
    private String email;
    private String phone;
    private String city;

    public CustomerDTO() {
    }

    public CustomerDTO(Integer custid, String custname, String email, String phone, String city) {
        this.custid = custid;
        this.custname = custname;
        this.email = email;
        this.phone = phone;
        this.city = city;
    }

    public Integer getCustid() {
        return custid;
    }

    public void setCustid(Integer custid) {
        this.custid = custid;
    }

    public String getCustname() {
        return custname;
    }

    public void setCustname(String custname) {
        this.custname = custname;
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
}
