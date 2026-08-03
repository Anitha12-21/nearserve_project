package com.example.demo.Service;

import java.util.List; 

import com.example.demo.Entity.Categories;
import com.example.demo.Entity.Provider;

public interface ProviderService {
         Provider register(Provider provider);
         Provider login(String email,String password);
         List<Categories> getAllCategories();
         List<Provider> getProvidersByCategory(Integer categoryid);
}
