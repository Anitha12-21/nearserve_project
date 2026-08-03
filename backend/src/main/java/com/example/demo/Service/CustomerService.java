package com.example.demo.Service;

import com.example.demo.Entity.Customer;

public interface CustomerService {
         Customer register(Customer customer);
         Customer login(String email,String password);
}
