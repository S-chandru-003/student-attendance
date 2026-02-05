package com.example.service;

import com.example.entity.Class;
import com.example.entity.Grade;
import com.example.entity.User;
import com.example.repository.ClassRepository;
import com.example.repository.GradeRepository;
import com.example.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class GradeService {
    
    @Autowired
    private GradeRepository gradeRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private ClassRepository classRepository;
    
    public Grade addGrade(Long studentId, Long classId, String examType, Double marks, Double maxMarks) {
        User student = userRepository.findById(studentId).orElse(null);
        Class classEntity = classRepository.findById(classId).orElse(null);
        
        if (student == null || classEntity == null) return null;
        
        Grade grade = new Grade(student, classEntity, examType, marks, maxMarks);
        return gradeRepository.save(grade);
    }
    
    public List<Grade> getStudentGrades(Long studentId) {
        User student = userRepository.findById(studentId).orElse(null);
        if (student == null) return new ArrayList<>();
        List<Grade> allGrades = new ArrayList<>();
        List<Class> classes = classRepository.findByStudentsContaining(student);
        for (Class c : classes) {
            allGrades.addAll(gradeRepository.findByStudentAndClassEntity(student, c));
        }
        return allGrades;
    }
    
    public List<Grade> getClassGrades(Long classId) {
        Class classEntity = classRepository.findById(classId).orElse(null);
        return gradeRepository.findByClassEntity(classEntity);
    }
    
    public List<Grade> getStudentClassGrades(Long studentId, Long classId) {
        User student = userRepository.findById(studentId).orElse(null);
        Class classEntity = classRepository.findById(classId).orElse(null);
        return gradeRepository.findByStudentAndClassEntity(student, classEntity);
    }
    
    public Grade updateGrade(Long gradeId, String examType, Double marks, Double maxMarks) {
        Grade grade = gradeRepository.findById(gradeId).orElse(null);
        if (grade != null) {
            if (examType != null) grade.setExamType(examType);
            if (marks != null) grade.setMarks(marks);
            if (maxMarks != null) grade.setMaxMarks(maxMarks);
            return gradeRepository.save(grade);
        }
        return null;
    }
    
    public void deleteGrade(Long gradeId) {
        gradeRepository.deleteById(gradeId);
    }
}