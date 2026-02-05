package com.example.repository;

import com.example.entity.Class;
import com.example.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ClassRepository extends JpaRepository<Class, Long> {
    List<Class> findByTeacher(User teacher);
    List<Class> findByStudentsContaining(User student);
}