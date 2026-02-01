package com.taskmanager.Crud.app.controller;

import com.taskmanager.Crud.app.DTO.TaskRequestDTO;
import com.taskmanager.Crud.app.DTO.TaskResponseDTO;
import com.taskmanager.Crud.app.Repository.TaskRepository;
import com.taskmanager.Crud.app.Repository.UserRepository;
import com.taskmanager.Crud.app.models.Task;
import com.taskmanager.Crud.app.models.User;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class TaskController {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;

    // ➕ CREATE TASK
    @PostMapping("/{userId}")
    public ResponseEntity<?> createTask(@PathVariable Long userId, @RequestBody TaskRequestDTO request) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Task task = new Task();
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setUser(user);

        taskRepository.save(task);
        return ResponseEntity.ok("Task created");
    }

    // 📄 GET ALL TASKS FOR A USER
    @GetMapping("/{userId}")
    public List<TaskResponseDTO> getTasks(@PathVariable Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return taskRepository.findByUser(user).stream()
                .map(task -> new TaskResponseDTO(
                        task.getId(),
                        task.getTitle(),
                        task.getDescription()
                ))
                .collect(Collectors.toList());
    }

    // ✏️ UPDATE TASK
    @PutMapping("/{id}")
    public ResponseEntity<?> updateTask(@PathVariable Long id, @RequestBody TaskRequestDTO request) {

        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());

        taskRepository.save(task);
        return ResponseEntity.ok("Task updated");
    }

    // ❌ DELETE TASK
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTask(@PathVariable Long id) {

        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        taskRepository.delete(task);
        return ResponseEntity.ok("Task deleted");
    }
}
