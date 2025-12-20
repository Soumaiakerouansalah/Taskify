
package com.example.backend.dto;
import java.time.LocalDate;

public record TaskDTO(
        Long id,
        String title,
        String description,
        LocalDate dueDate,
        boolean completed
) {}
