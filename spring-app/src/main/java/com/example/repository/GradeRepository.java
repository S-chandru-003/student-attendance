package com.example.repository;

import com.example.entity.Grade;
import com.example.entity.Class;
import com.example.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GradeRepository extends JpaRepository<Grade, Long> {
    List<Grade> findByStudentAndClassEntity(User student, Class classEntity);
    List<Grade> findByClassEntity(Class classEntity);
}