package com.example.demo.ServiceImpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.Entity.Provider;
import com.example.demo.Repository.ManageProvidersRepository;
import com.example.demo.Service.ManageProvidersService;
@Service
public class ManageProvidersServiceImpl implements ManageProvidersService{
	@Autowired
	private ManageProvidersRepository repo;
	public List<Provider> getAllProviders() {
	    return repo.findAll();
	}
	@Override
    public List<Provider> getPendingProviders() {

        return repo.findByStatus("Pending");
    }

    @Override
    public void approveProvider(Integer id) {

        Provider provider = repo.findById(id).orElse(null);

        if (provider != null) {

            provider.setStatus("Approved");

            repo.save(provider);
        }
    }
    @Override
    public void rejectProvider(Integer id) {

        Provider provider = repo.findById(id).orElse(null);

        if (provider != null) {
            provider.setStatus("Rejected");
            repo.save(provider);
        }
    }
}
