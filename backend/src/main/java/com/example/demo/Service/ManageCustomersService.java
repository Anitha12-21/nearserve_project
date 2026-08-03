package com.example.demo.Service;

import java.util.List;

import com.example.demo.Entity.Customer;

public interface ManageCustomersService {

    List<Customer> getAllCustomers();

    Customer getCustomerById(Integer id);

    void deleteCustomer(Integer id);

}