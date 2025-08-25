package com.ecommerce.backend.controller;

import com.ecommerce.backend.dto.JwtResponse;
import com.ecommerce.backend.dto.LoginRequest;
import com.ecommerce.backend.dto.RegisterRequest;
import com.ecommerce.backend.entity.User;
import com.ecommerce.backend.service.AuthService;
import com.ecommerce.backend.util.JwtUtil;
import javax.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*", maxAge = 3600)
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private AuthenticationManager authenticationManager;

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@Valid @RequestBody RegisterRequest registerRequest) {
        try {
            User user = authService.registerUser(
                    registerRequest.getFirstName(),
                    registerRequest.getLastName(),
                    registerRequest.getEmail(),
                    registerRequest.getPassword()
            );

            return ResponseEntity.ok().body("{\"message\": \"User registered successfully!\"}");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body("{\"error\": \"" + e.getMessage() + "\"}");
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {
        try {
            System.out.println("DEBUG: Login attempt for email: " + loginRequest.getEmail());
            
            // First try our custom authentication
            Optional<User> userOpt = authService.authenticateUser(loginRequest.getEmail(), loginRequest.getPassword());
            if (userOpt.isPresent()) {
                User user = userOpt.get();
                System.out.println("DEBUG: User authenticated successfully: " + user.getEmail());
                
                String jwt = jwtUtil.generateToken(user);
                System.out.println("DEBUG: JWT generated successfully: " + jwt.substring(0, 20) + "...");

                JwtResponse response = new JwtResponse(
                        jwt,
                        user.getId(),
                        user.getEmail(),
                        user.getFirstName(),
                        user.getLastName(),
                        user.getRole().name()
                );
                System.out.println("DEBUG: Returning success response");
                return ResponseEntity.ok(response);
            } else {
                System.out.println("DEBUG: Authentication failed - user not found or password mismatch");
                return ResponseEntity.badRequest().body("{\"error\": \"Invalid credentials!\"}");
            }
        } catch (Exception e) {
            System.out.println("DEBUG: Exception during authentication: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body("{\"error\": \"Invalid credentials!\"}");
        }
    }

    @GetMapping("/profile")
    public ResponseEntity<?> getUserProfile(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        return ResponseEntity.ok(user);
    }
}
