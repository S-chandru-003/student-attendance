package com.example.controller;

import com.example.entity.Attendance;
import com.example.service.AttendanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:3000", "http://127.0.0.1:3000"})
public class AttendanceController {
    
    @Autowired
    private AttendanceService attendanceService;
    
    @PostMapping("/teacher/attendance")
    public Attendance markAttendance(@RequestParam Long studentId, @RequestParam Long classId, 
                                   @RequestParam String date, @RequestParam Boolean present) {
        return attendanceService.markAttendance(studentId, classId, date, present);
    }
    
    @GetMapping("/student/{studentId}/attendance")
    public List<Attendance> getStudentAttendance(@PathVariable Long studentId) {
        return attendanceService.getStudentAttendance(studentId);
    }
    
    @GetMapping("/teacher/class/{classId}/attendance")
    public List<Attendance> getClassAttendance(@PathVariable Long classId) {
        return attendanceService.getClassAttendance(classId);
    }
    
    @GetMapping("/teacher/class/{classId}/attendance/{date}")
    public List<Attendance> getClassAttendanceByDate(@PathVariable Long classId, @PathVariable String date) {
        return attendanceService.getClassAttendanceByDate(classId, date);
    }
}