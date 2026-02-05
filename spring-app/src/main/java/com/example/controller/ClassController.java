package com.example.controller;

import com.example.entity.Class;
import com.example.entity.User;
import com.example.service.ClassService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:3000", "http://127.0.0.1:3000"})
public class ClassController {
    
    @Autowired
    private ClassService classService;
    
    @PostMapping("/admin/classes")
    public Class createClass(@RequestParam String name, @RequestParam String subject, 
                           @RequestParam(required = false) Long teacherId) {
        return classService.createClass(name, subject, teacherId);
    }
    
    @GetMapping("/admin/classes")
    public List<Class> getAllClasses() {
        return classService.getAllClasses();
    }
    
    @GetMapping("/teacher/{teacherId}/classes")
    public List<Class> getTeacherClasses(@PathVariable Long teacherId) {
        return classService.getTeacherClasses(teacherId);
    }
    
    @GetMapping("/student/{studentId}/classes")
    public List<Class> getStudentClasses(@PathVariable Long studentId) {
        return classService.getStudentClasses(studentId);
    }
    
    @GetMapping("/teacher/class/{classId}/students")
    public List<User> getClassStudents(@PathVariable Long classId) {
        return classService.getClassStudents(classId);
    }
    
    @PostMapping("/admin/classes/{classId}/students/{studentId}")
    public ResponseEntity<?> assignStudentToClass(@PathVariable Long classId, @PathVariable Long studentId) {
        if (classService.assignStudentToClass(classId, studentId)) {
            return ResponseEntity.ok("Student assigned to class");
        }
        return ResponseEntity.badRequest().body("Invalid class or student");
    }
    
    @DeleteMapping("/admin/classes/{classId}/students/{studentId}")
    public ResponseEntity<?> removeStudentFromClass(@PathVariable Long classId, @PathVariable Long studentId) {
        if (classService.removeStudentFromClass(classId, studentId)) {
            return ResponseEntity.ok("Student removed from class");
        }
        return ResponseEntity.badRequest().body("Invalid class or student");
    }
}