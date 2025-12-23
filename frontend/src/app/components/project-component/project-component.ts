import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Project, ProjectService } from '../../services/ProjectService/project-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-project',
  templateUrl: './project-component.html',
  styleUrls: ['./project-component.css'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule
  ],
})
export class ProjectComponent implements OnInit {

  projects: Project[] = [];
  searchTerm = '';

  // 🔹 Pagination
  currentPage = 1;
  pageSize = 9;

  showModal = false;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  newProject: Project = {
    title: '',
    description: ''
  };

  constructor(
    private projectService: ProjectService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.projectService.getAllProjects().subscribe({
      next: (data) => {
        this.projects = data;
        this.currentPage = 1;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Error loading projects';
        this.isLoading = false;
        console.error(error);
      }
    });
  }


  // FILTERING
 
  get filteredProjects(): Project[] {
    if (!this.searchTerm.trim()) {
      return this.projects;
    }
    
    const term = this.searchTerm.toLowerCase();
    return this.projects.filter(project => 
      project.title?.toLowerCase().includes(term)
    );
  }

  onSearchChange(): void {
    this.currentPage = 1;
  }

  // PAGINATION

  get paginatedProjects(): Project[] {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    return this.filteredProjects.slice(start, end);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredProjects.length / this.pageSize);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }



  openModal(): void {
    this.showModal = true;
    this.resetForm();
  }

  closeModal(): void {
    this.showModal = false;
    this.resetForm();
  }

  resetForm(): void {
    this.newProject = {
      title: '',
      description: ''
    };
    this.errorMessage = '';
    this.successMessage = '';
  }

 
  createProject(): void {
    if (!this.newProject.title?.trim()) {
      this.errorMessage = 'Project title is required';
      return;
    }

    if (!this.newProject.description?.trim()) {
      this.newProject.description = null;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.projectService.createProject(this.newProject).subscribe({
      next: (project) => {
        this.projects.unshift(project);
        this.currentPage = 1;
        this.successMessage = 'Project created successfully!';
        this.isLoading = false;

        setTimeout(() => {
          this.closeModal();
          this.successMessage = '';
        }, 1500);
      },
      error: (error) => {
        this.errorMessage = 'Error creating project';
        this.isLoading = false;
        console.error(error);
      }
    });
  }


  deleteProject(id?: number): void {
    if (!id) return;

    if (confirm('Are you sure you want to delete this project?')) {
      this.projectService.deleteProject(id).subscribe({
        next: () => {
          this.projects = this.projects.filter(p => p.id !== id);
          this.currentPage = Math.min(this.currentPage, this.totalPages || 1);
          this.successMessage = 'Project deleted successfully!';
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (error) => {
          this.errorMessage = 'Error deleting project';
          console.error(error);
        }
      });
    }
  }

 
  goToProject(id?: number): void {
    if (!id) return;
    this.router.navigate(['/project', id]);
  }
}