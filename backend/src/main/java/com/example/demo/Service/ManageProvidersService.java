package com.example.demo.Service;


import java.util.List;

import com.example.demo.Entity.Provider;

public interface ManageProvidersService {
	List<Provider> getAllProviders();
	List<Provider> getPendingProviders();
	void approveProvider(Integer id);
	void rejectProvider(Integer id);

}
