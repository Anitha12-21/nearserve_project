package com.example.demo.Api;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.Dto.CategoryDTO;
import com.example.demo.Dto.DtoMapper;
import com.example.demo.Entity.Categories;
import com.example.demo.Service.ManageCategoriesService;

// New REST layer wrapping the existing ManageCategoriesService untouched.
@RestController
@RequestMapping("/api/categories")
public class CategoryApiController {

    @Autowired
    private ManageCategoriesService service;

    @GetMapping
    public List<CategoryDTO> getAll() {
        return service.getAllCategories().stream()
                .map(DtoMapper::toCategoryDTO)
                .toList();
    }

    @PostMapping
    public ResponseEntity<?> add(@RequestBody Categories category) {
        Categories saved = service.AddCategory(category);
        if (saved == null) {
            Map<String, String> err = new HashMap<>();
            err.put("error", "Category already exists");
            return ResponseEntity.badRequest().body(err);
        }
        return ResponseEntity.ok(DtoMapper.toCategoryDTO(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Integer id, @RequestBody Categories category) {
        service.updateCategory(id, category.getCategory());
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Integer id) {
        service.deleteCategory(id);
        return ResponseEntity.ok().build();
    }
}
