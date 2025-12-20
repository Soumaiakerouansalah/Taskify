package com.example.backend.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.backend.entity.Task;
import com.example.backend.service.TaskService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
public class TaskController {

    private final TaskService taskService;

    @PostMapping("/project/{projectId}")
    public ResponseEntity<Task> createTask(@PathVariable Long projectId, @RequestBody Task task) {
        return ResponseEntity.ok(taskService.createTask(projectId, task));
    }

    @GetMapping("/project/{projectId}")
    public ResponseEntity<List<Task>> getTasksByProject(@PathVariable Long projectId) {
        return ResponseEntity.ok(taskService.getTasksByProject(projectId));
    }

    @PatchMapping("/complete/{taskId}")
    public ResponseEntity<String> markTaskCompleted(@PathVariable Long taskId) {
        taskService.markAsCompleted(taskId);
          return ResponseEntity.ok(" Task completed (id = " + taskId + ")");
    }

    @DeleteMapping("/{taskId}")
    public ResponseEntity<String> deleteTask(@PathVariable Long taskId) {
        taskService.deleteTask(taskId);
          return ResponseEntity.ok(" Task successfully deleted (id = " + taskId + ")");

    }
}
