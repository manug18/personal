package com.ecommerce.backend.config;

import com.ecommerce.backend.entity.Product;
import com.ecommerce.backend.entity.Role;
import com.ecommerce.backend.entity.User;
import com.ecommerce.backend.repository.ProductRepository;
import com.ecommerce.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Create admin user if not exists
        if (!userRepository.existsByEmail("admin@example.com")) {
            User admin = new User();
            admin.setFirstName("Admin");
            admin.setLastName("User");
            admin.setEmail("admin@example.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(Role.ADMIN);
            userRepository.save(admin);
        }

        // Create sample user if not exists
        if (!userRepository.existsByEmail("user@example.com")) {
            User user = new User();
            user.setFirstName("John");
            user.setLastName("Doe");
            user.setEmail("user@example.com");
            user.setPassword(passwordEncoder.encode("user123"));
            user.setRole(Role.USER);
            userRepository.save(user);
        }

        // Create sample products if not exists
        if (productRepository.count() == 0) {
            Product product1 = new Product();
            product1.setName("Laptop");
            product1.setDescription("High-performance laptop for work and gaming");
            product1.setPrice(new BigDecimal("999.99"));
            product1.setStockQuantity(10);
            product1.setCategory("Electronics");
            product1.setImageUrl("https://via.placeholder.com/300x300");
            productRepository.save(product1);

            Product product2 = new Product();
            product2.setName("Smartphone");
            product2.setDescription("Latest smartphone with advanced features");
            product2.setPrice(new BigDecimal("699.99"));
            product2.setStockQuantity(25);
            product2.setCategory("Electronics");
            product2.setImageUrl("https://via.placeholder.com/300x300");
            productRepository.save(product2);

            Product product3 = new Product();
            product3.setName("T-Shirt");
            product3.setDescription("Comfortable cotton t-shirt");
            product3.setPrice(new BigDecimal("29.99"));
            product3.setStockQuantity(50);
            product3.setCategory("Clothing");
            product3.setImageUrl("https://via.placeholder.com/300x300");
            productRepository.save(product3);

            Product product4 = new Product();
            product4.setName("Running Shoes");
            product4.setDescription("Professional running shoes for athletes");
            product4.setPrice(new BigDecimal("129.99"));
            product4.setStockQuantity(20);
            product4.setCategory("Sports");
            product4.setImageUrl("https://via.placeholder.com/300x300");
            productRepository.save(product4);
        }
    }
}
