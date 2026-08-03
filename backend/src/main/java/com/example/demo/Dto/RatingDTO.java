package com.example.demo.Dto;

public class RatingDTO {
    private Integer reviewid;
    private Integer bookingid;
    private Integer rating;
    private String comment;

    public RatingDTO() {
    }

    public RatingDTO(Integer reviewid, Integer bookingid, Integer rating, String comment) {
        this.reviewid = reviewid;
        this.bookingid = bookingid;
        this.rating = rating;
        this.comment = comment;
    }

    public Integer getReviewid() {
        return reviewid;
    }

    public void setReviewid(Integer reviewid) {
        this.reviewid = reviewid;
    }

    public Integer getBookingid() {
        return bookingid;
    }

    public void setBookingid(Integer bookingid) {
        this.bookingid = bookingid;
    }

    public Integer getRating() {
        return rating;
    }

    public void setRating(Integer rating) {
        this.rating = rating;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }
}
