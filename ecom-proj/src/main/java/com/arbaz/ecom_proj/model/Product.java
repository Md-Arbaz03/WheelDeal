package com.arbaz.ecom_proj.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String name;
    private String description;
    private String brand;
    private double price;
    private int stockQuantity;
    private boolean productAvailable;
    private String category;
    private Date releaseDate;

    private String imageName;
    private String imageType;
    @Lob
    private byte[] imageData;
}
