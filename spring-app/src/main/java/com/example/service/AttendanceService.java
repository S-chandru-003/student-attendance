package com.example.service;

import com.example.entity.Attendance;
import com.example.entity.Class;
import com.example.entity.User;
import com.example.repository.AttendanceRepository;
import com.example.repository.ClassRepository;
import com.example.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class AttendanceService {
    
    @Autowired
    private AttendanceRepository attendanceRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private ClassRepository classRepository;
    
    public Attendance markAttendance(Long studentId, Long classId, String dateStr, Boolean present) {
        User student = userRepository.findById(studentId).orElse(null);
        Class classEntity = classRepository.findById(classId).orElse(null);
        
        if (student == null || classEntity == null) return null;
        
        LocalDate date = LocalDate.parse(dateStr);
        
        Optional<Attendance> existing = attendanceRepository.findByStudentAndClassEntityAndDate(student, classEntity, date);
        
        Attendance attendance;
        if (existing.isPresent()) {
            attendance = existing.get();
            attendance.setPresent(present);
        } else {
            attendance = new Attendance(student, classEntity, date, present);
        }
        
        return attendanceRepository.save(attendance);
    }
    
    public List<Attendance> getStudentAttendance(Long studentId) {
        User student = userRepository.findById(studentId).orElse(null);
        if (student == null) return new ArrayList<>();
        List<Attendance> allAttendance = new ArrayList<>();
        List<Class> classes = classRepository.findByStudentsContaining(student);
        for (Class c : classes) {
            allAttendance.addAll(attendanceRepository.findByStudentAndClassEntity(student, c));
        }
        return allAttendance;
    }
    
    public List<Attendance> getClassAttendance(Long classId) {
        Class classEntity = classRepository.findById(classId).orElse(null);
        if (classEntity != null) {
            List<Attendance> allAttendance = new ArrayList<>();
            for (User student : classEntity.getStudents()) {
                allAttendance.addAll(attendanceRepository.findByStudentAndClassEntity(student, classEntity));
            }
            return allAttendance;
        }
        return new ArrayList<>();
    }
    
    public List<Attendance> getClassAttendanceByDate(Long classId, String date) {
        Class classEntity = classRepository.findById(classId).orElse(null);
        LocalDate attendanceDate = LocalDate.parse(date);
        return attendanceRepository.findByClassEntityAndDate(classEntity, attendanceDate);
    }
}