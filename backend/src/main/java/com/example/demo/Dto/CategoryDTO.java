package com.example.demo.Dto;

public class CategoryDTO {
    private Integer categoryid;
    private String category;

    public CategoryDTO() {
    }

    public CategoryDTO(Integer categoryid, String category) {
        this.categoryid = categoryid;
        this.category = category;
    }

    public Integer getCategoryid() {
        return categoryid;
    }

    public void setCategoryid(Integer categoryid) {
        this.categoryid = categoryid;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }
}
