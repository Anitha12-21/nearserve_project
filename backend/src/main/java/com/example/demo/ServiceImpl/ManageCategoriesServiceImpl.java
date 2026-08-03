package com.example.demo.ServiceImpl;

import java.util.List;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.Entity.Categories;
import com.example.demo.Repository.AdminDashboardRepository;
import com.example.demo.Service.ManageCategoriesService;
@Service
public class ManageCategoriesServiceImpl implements ManageCategoriesService{
	@Autowired
	private AdminDashboardRepository repo;
	public Categories AddCategory(Categories cat) {
		Categories existingcat = repo.findByCategory(cat.getCategory());

	    if (existingcat != null) {
	        return null;
	    }

	    return repo.save(cat);
	}
	public List<Categories> getAllCategories(){
		return repo.findAll();
	}
	public void deleteCategory(int id) {
	    repo.deleteById(id);
	}
	@Override
    public void updateCategory(Integer categoryid, String category) {
        Categories cat = repo.findById(categoryid).orElse(null);
        if (cat != null) {
            cat.setCategory(category);
            repo.save(cat);
        }
    }

}
