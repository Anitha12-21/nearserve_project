package com.example.demo.ServiceImpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.Entity.Categories;
import com.example.demo.Entity.Provider;
import com.example.demo.Repository.AdminDashboardRepository;
import com.example.demo.Repository.ProviderRepository;
import com.example.demo.Service.ProviderService;

@Service
public class ProviderServiceImpl implements ProviderService{
	@Autowired
	private ProviderRepository repo;
	@Autowired
	private AdminDashboardRepository repos;
	public List<Categories> getAllCategories() {
	    return repos.findAll();
	}
	public Provider register(Provider provider) {
		Provider existingprovider = repo.findByEmail(provider.getEmail());

	    if (existingprovider != null) {
	        return null;
	    }

	    return repo.save(provider);
	}
	public Provider login(String email, String password) {

        Provider provider = repo.findByEmail(email);

        if (provider != null && provider.getPassword().equals(password)) {
            return provider;
        }

        return null;
    }
	@Override
	public List<Provider> getProvidersByCategory(Integer categoryid) {

	    return repo.findByCategory_Categoryid(categoryid);

	}
}
