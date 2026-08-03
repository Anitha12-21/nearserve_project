package com.example.demo.ServiceImpl;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.stereotype.Service;

import com.example.demo.Entity.Customer;
import com.example.demo.Repository.CustomerRepository;
import com.example.demo.Service.CustomerService;

import jakarta.websocket.server.ServerEndpoint;
@Service
public class CustomerServiceImpl implements CustomerService {
	@Autowired
	private CustomerRepository repo;
	@Override
	public Customer register(Customer customer) {
		Customer existingcustomer = repo.findByEmail(customer.getEmail());

	    if (existingcustomer != null) {
	        return null;
	    }

	    return repo.save(customer);
	}
	public Customer login(String email, String password) {

        Customer customer = repo.findByEmail(email);

        if (customer != null && customer.getPassword().equals(password)) {
            return customer;
        }

        return null;
    }
}