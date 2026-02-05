package com.example.repository;

import com.example.entity.Attendance;
import com.example.entity.Class;
import com.example.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByStudentAndClassEntity(User student, Class classEntity);
    List<Attendance> findByClassEntityAndDate(Class classEntity, LocalDate date);
    Optional<Attendance> findByStudentAndClassEntityAndDate(User student, Class classEntity, LocalDate date);
}