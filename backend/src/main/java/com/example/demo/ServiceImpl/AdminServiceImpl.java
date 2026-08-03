package com.example.demo.ServiceImpl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.Entity.Admin;
import com.example.demo.Entity.Customer;
import com.example.demo.Repository.AdminRepository;
import com.example.demo.Service.AdminService;
@Service
public class AdminServiceImpl implements AdminService{
	@Autowired
	private AdminRepository repo;
	public Admin login(String email, String password) {

        Admin admin = repo.findByEmail(email);

        if (admin != null && admin.getPassword().equals(password)) {
            return admin;
        }

        return null;
    }
}
