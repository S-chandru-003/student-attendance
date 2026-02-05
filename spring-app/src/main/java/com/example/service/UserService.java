package com.example.service;

import com.example.entity.User;
import com.example.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {
    
    @Autowired
    private UserRepository userRepository;
    
    public User createUser(User user) {
        return userRepository.save(user);
    }
    
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
    
    public List<User> getTeachers() {
        return userRepository.findByRole(User.Role.TEACHER);
    }
    
    public List<User> getStudents() {
        return userRepository.findByRole(User.Role.STUDENT);
    }
    
    public User getUserById(Long id) {
        return userRepository.findById(id).orElse(null);
    }
    
    public User updateUser(Long id, User user) {
        user.setId(id);
        return userRepository.save(user);
    }
    
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
    
    public User authenticateUser(String username, String password, String role) {
        return userRepository.findAll().stream()
            .filter(user -> user.getUsername().equals(username) && 
                           user.getPassword().equals(password) && 
                           user.getRole().toString().equals(role))
            .findFirst()
            .orElse(null);
    }
}