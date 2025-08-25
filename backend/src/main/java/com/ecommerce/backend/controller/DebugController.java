package com.ecommerce.backend.controller;

import com.ecommerce.backend.entity.User;
import com.ecommerce.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/debug")
public class DebugController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @GetMapping("/users")
    public Map<String, Object> getUsers() {
        Map<String, Object> response = new HashMap<>();
        response.put("users", userRepository.findAll());
        return response;
    }

    @PostMapping("/test-password")
    public Map<String, Object> testPassword(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String password = request.get("password");
        
        Map<String, Object> response = new HashMap<>();
        
        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            boolean matches = passwordEncoder.matches(password, user.getPassword());
            
            response.put("userFound", true);
            response.put("email", user.getEmail());
            response.put("storedPasswordHash", user.getPassword());
            response.put("inputPassword", password);
            response.put("passwordMatches", matches);
            response.put("enabled", user.isEnabled());
            response.put("role", user.getRole());
        } else {
            response.put("userFound", false);
            response.put("email", email);
        }
        
        return response;
    }
}
