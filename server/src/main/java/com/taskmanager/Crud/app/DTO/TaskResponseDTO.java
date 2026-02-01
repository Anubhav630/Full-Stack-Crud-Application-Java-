package com.taskmanager.Crud.app.DTO;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;

@Data
@AllArgsConstructor
public class TaskResponseDTO {

    private Long id;
    private String title;
    private String description;

}
