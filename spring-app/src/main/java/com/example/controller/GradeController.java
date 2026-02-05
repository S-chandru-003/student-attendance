package com.example.controller;

import com.example.entity.Grade;
import com.example.service.GradeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:3000", "http://127.0.0.1:3000"})
public class GradeController {
    
    @Autowired
    private GradeService gradeService;
    
    @PostMapping("/teacher/grades")
    public Grade addGrade(@RequestParam Long studentId, @RequestParam Long classId, 
                        @RequestParam String examType, @RequestParam Double marks, 
                        @RequestParam Double maxMarks) {
        return gradeService.addGrade(studentId, classId, examType, marks, maxMarks);
    }
    
    @GetMapping("/student/{studentId}/grades")
    public List<Grade> getStudentGrades(@PathVariable Long studentId) {
        return gradeService.getStudentGrades(studentId);
    }
    
    @GetMapping("/teacher/class/{classId}/grades")
    public List<Grade> getClassGrades(@PathVariable Long classId) {
        return gradeService.getClassGrades(classId);
    }
    
    @GetMapping("/student/{studentId}/class/{classId}/grades")
    public List<Grade> getStudentClassGrades(@PathVariable Long studentId, @PathVariable Long classId) {
        return gradeService.getStudentClassGrades(studentId, classId);
    }
    
    @PutMapping("/teacher/grades/{gradeId}")
    public Grade updateGrade(@PathVariable Long gradeId, 
                           @RequestParam(required = false) String examType,
                           @RequestParam(required = false) Double marks,
                           @RequestParam(required = false) Double maxMarks) {
        return gradeService.updateGrade(gradeId, examType, marks, maxMarks);
    }
    
    @DeleteMapping("/teacher/grades/{gradeId}")
    public void deleteGrade(@PathVariable Long gradeId) {
        gradeService.deleteGrade(gradeId);
    }
}