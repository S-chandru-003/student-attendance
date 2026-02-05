package com.example.config;

import com.example.entity.*;
import com.example.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired private UserRepository userRepository;
    @Autowired private ClassRepository classRepository;
    
    @Override
    public void run(String... args) throws Exception {
        // Create initial admin user only if no users exist
        if (userRepository.count() == 0) {
            User admin = new User("admin", "password", "System Administrator", "admin@college.edu", User.Role.ADMIN);
            User teacher = new User("jsmith", "teacher123", "John Smith", "john.smith@college.edu", User.Role.TEACHER);
            User student1 = new User("ajohnson", "student123", "Alice Johnson", "alice.johnson@college.edu", User.Role.STUDENT);
            User student2 = new User("bwilson", "student123", "Bob Wilson", "bob.wilson@college.edu", User.Role.STUDENT);
            
            userRepository.saveAll(Arrays.asList(admin, teacher, student1, student2));
            
            // Create sample classes
            com.example.entity.Class mathClass = new com.example.entity.Class("Math 101", "Mathematics", teacher);
            com.example.entity.Class physicsClass = new com.example.entity.Class("Physics 101", "Physics", teacher);
            
            classRepository.saveAll(Arrays.asList(mathClass, physicsClass));
            
            // Assign students to classes
            mathClass.setStudents(Arrays.asList(student1, student2));
            physicsClass.setStudents(Arrays.asList(student1));
            
            classRepository.saveAll(Arrays.asList(mathClass, physicsClass));
        }
    }
}