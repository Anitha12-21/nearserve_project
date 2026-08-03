package com.example.demo.ServiceImpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.Entity.Customer;
import com.example.demo.Repository.CustomerRepository;
import com.example.demo.Service.ManageCustomersService;

@Service
public class ManageCustomersServiceImpl implements ManageCustomersService {

    @Autowired
    private CustomerRepository repo;

    @Override
    public List<Customer> getAllCustomers() {
        return repo.findAll();
    }

    @Override
    public Customer getCustomerById(Integer id) {
        return repo.findById(id).orElse(null);
    }

    @Override
    public void deleteCustomer(Integer id) {
        repo.deleteById(id);
    }

}