package com.example.backend.dto;


public record ProjectProgressDTO(
        int totalTasks,
        int completedTasks,
        double percentage
) {}
