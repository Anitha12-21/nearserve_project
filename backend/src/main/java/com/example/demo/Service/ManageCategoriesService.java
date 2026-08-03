package com.example.demo.Service;

import java.util.List;

import com.example.demo.Entity.Categories;

public interface ManageCategoriesService {
	Categories AddCategory(Categories cat);
	List<Categories> getAllCategories();
	void deleteCategory(int id);
	void updateCategory(Integer categoryid, String category);
}
