package com.taskmanager.Crud.app.Repository;

import com.taskmanager.Crud.app.models.Task;
import com.taskmanager.Crud.app.models.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByUser(User user);
}
