// src/app/models/task.model.ts
export interface Task {
  id: number;
  title: string;
  description?: string;
  dueDate?: string; // format ISO ou yyyy-MM-dd
  completed: boolean;
  projectId?: number;
}
