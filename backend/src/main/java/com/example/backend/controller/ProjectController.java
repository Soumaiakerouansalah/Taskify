package com.example.backend.controller;

import com.example.backend.entity.Project;
import com.example.backend.security.JwtUtil;
import com.example.backend.service.ProjectService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
public class ProjectController {

    private final ProjectService projectService;
    private final JwtUtil jwtUtil;

    @PostMapping
    public ResponseEntity<Project> createProject(@RequestBody Project project, HttpServletRequest request) {
        String email = jwtUtil.extractEmailFromRequest(request);
        Project savedProject = projectService.createProject(project, email);
        return ResponseEntity.ok(savedProject);
    }

    @GetMapping
    public ResponseEntity<List<Project>> getAllProjects(HttpServletRequest request) {
        String email = jwtUtil.extractEmailFromRequest(request);
        List<Project> projects = projectService.getAllProjects(email);
        return ResponseEntity.ok(projects);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Project> getProjectById(@PathVariable Long id) {
        Project project = projectService.getProjectById(id);
        return ResponseEntity.ok(project);
    }

@DeleteMapping("/{id}")
public ResponseEntity<Map<String, String>> deleteProject(@PathVariable Long id) {
    projectService.deleteProject(id);
    Map<String, String> response = new HashMap<>();
    response.put("message", "Project deleted successfully");
    return ResponseEntity.ok(response);
}



}


