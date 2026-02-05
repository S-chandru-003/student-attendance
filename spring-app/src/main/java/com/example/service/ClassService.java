package com.example.service;

import com.example.entity.Class;
import com.example.entity.User;
import com.example.repository.ClassRepository;
import com.example.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class ClassService {
    
    @Autowired
    private ClassRepository classRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    public Class createClass(String name, String subject, Long teacherId) {
        Class newClass = new Class();
        newClass.setName(name);
        newClass.setSubject(subject);
        
        if (teacherId != null) {
            User teacher = userRepository.findById(teacherId).orElse(null);
            newClass.setTeacher(teacher);
        }
        
        return classRepository.save(newClass);
    }
    
    public List<Class> getAllClasses() {
        return classRepository.findAll();
    }
    
    public List<Class> getTeacherClasses(Long teacherId) {
        User teacher = userRepository.findById(teacherId).orElse(null);
        return classRepository.findByTeacher(teacher);
    }
    
    public List<Class> getStudentClasses(Long studentId) {
        User student = userRepository.findById(studentId).orElse(null);
        return classRepository.findByStudentsContaining(student);
    }
    
    public List<User> getClassStudents(Long classId) {
        Class classEntity = classRepository.findById(classId).orElse(null);
        return classEntity != null ? classEntity.getStudents() : new ArrayList<>();
    }
    
    public boolean assignStudentToClass(Long classId, Long studentId) {
        Class classEntity = classRepository.findById(classId).orElse(null);
        User student = userRepository.findById(studentId).orElse(null);
        
        if (classEntity != null && student != null && student.getRole() == User.Role.STUDENT) {
            if (classEntity.getStudents() == null) {
                classEntity.setStudents(new ArrayList<>());
            }
            if (!classEntity.getStudents().contains(student)) {
                classEntity.getStudents().add(student);
                classRepository.save(classEntity);
            }
            return true;
        }
        return false;
    }
    
    public boolean removeStudentFromClass(Long classId, Long studentId) {
        Class classEntity = classRepository.findById(classId).orElse(null);
        User student = userRepository.findById(studentId).orElse(null);
        
        if (classEntity != null && student != null) {
            if (classEntity.getStudents() != null) {
                classEntity.getStudents().remove(student);
                classRepository.save(classEntity);
            }
            return true;
        }
        return false;
    }
}