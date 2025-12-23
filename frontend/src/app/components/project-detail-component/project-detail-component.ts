import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Project, ProjectService } from '../../services/ProjectService/project-service';
import { TaskService } from '../../services/Task/task';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-project-detail',
  templateUrl: './project-detail-component.html',
  styleUrls: ['./project-detail-component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule],
})
export class ProjectDetailComponent implements OnInit {

  project!: Project;

  tasks: Task[] = [];
  filteredTasks: Task[] = [];

  newTask: Partial<Task> = {
    title: '',
    description: '',
    dueDate: undefined,
    completed: false
  };

  searchTerm: string = '';
  filterStatus: 'all' | 'completed' | 'pending' = 'all';

  successMessage = '';
  errorMessage = '';
  progress = 0;
  showAddTask = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private projectService: ProjectService,
    private taskService: TaskService
  ) {}

  ngOnInit(): void {
    const projectId = Number(this.route.snapshot.paramMap.get('id'));
    if (projectId) {
      this.loadProject(projectId);
      this.loadTasks(projectId);
    } else {
      this.errorMessage = 'Invalid project ID';
    }
  }

  loadProject(id: number) {
    this.projectService.getProjectById(id).subscribe({
      next: data => this.project = data,
      error: err => {
        this.errorMessage = 'Error loading project';
        console.error(err);
      }
    });
  }

  loadTasks(projectId: number) {
    this.taskService.getTasksByProject(projectId).subscribe({
      next: data => {
        this.tasks = data;
        this.applyFilters();
        this.calculateProgress();
      },
      error: err => {
        this.errorMessage = 'Error loading tasks';
        console.error(err);
      }
    });
  }

  toggleAddTask() {
    this.showAddTask = !this.showAddTask;
    this.successMessage = '';
    this.errorMessage = '';
  }

  addTask() {
    if (!this.project || !this.newTask.title) {
      this.errorMessage = 'Task title is required';
      return;
    }

    this.taskService.createTask(this.project.id!, this.newTask).subscribe({
      next: task => {
        this.tasks.push(task);
        this.applyFilters();
        this.calculateProgress();

        this.newTask = {
          title: '',
          description: '',
          dueDate: undefined,
          completed: false
        };

        this.successMessage = 'Task added successfully';
        this.showAddTask = false;

        setTimeout(() => this.successMessage = '', 3000);
      },
      error: err => {
        this.errorMessage = 'Error adding task';
        console.error(err);
      }
    });
  }

  markTaskCompleted(task: Task) {
    if (!task.id || task.completed) return;

    this.taskService.updateTask(task.id).subscribe({
      next: () => {
        task.completed = true;
        this.applyFilters();
        this.calculateProgress();
        this.successMessage = 'Task marked as completed';
        setTimeout(() => this.successMessage = '', 2000);
      },
      error: err => {
        this.errorMessage = 'Error updating task';
        console.error(err);
      }
    });
  }

  deleteTask(taskId: number) {
    if (!confirm('Are you sure you want to delete this task?')) return;

    this.taskService.deleteTask(taskId).subscribe({
      next: () => {
        this.tasks = this.tasks.filter(t => t.id !== taskId);
        this.applyFilters();
        this.calculateProgress();
        this.successMessage = 'Task deleted successfully';
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: err => {
        this.errorMessage = 'Error deleting task';
        console.error(err);
      }
    });
  }

  applyFilters() {
    this.filteredTasks = this.tasks.filter(task => {
      const matchesSearch =
        task.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        (task.description ?? '').toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesStatus =
        this.filterStatus === 'all' ||
        (this.filterStatus === 'completed' && task.completed) ||
        (this.filterStatus === 'pending' && !task.completed);

      return matchesSearch && matchesStatus;
    });
  }

  calculateProgress() {
    this.progress = this.tasks.length
      ? Math.round((this.tasks.filter(t => t.completed).length / this.tasks.length) * 100)
      : 0;
  }

  getCompletedTasksCount(): number {
    return this.tasks.filter(t => t.completed).length;
  }

  goBack() {
    this.router.navigate(['/projects']);
  }
}