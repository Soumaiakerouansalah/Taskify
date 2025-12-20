import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common'; // <-- remplace BrowserModule
import { Project, ProjectService } from '../../services/ProjectService/project-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-project',
  templateUrl: './project-component.html',
  styleUrls: ['./project-component.css'],
  standalone: true,       // <-- si tu veux utiliser ce composant standalone
  imports: [
    CommonModule,          // <-- directives comme NgIf, NgFor
    FormsModule,
    HttpClientModule
  ],
})
export class ProjectComponent implements OnInit {
  projects: Project[] = [];
  showModal = false;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

 newProject: Project = {
  title: '',
  description: ''
};




  constructor(private projectService: ProjectService,private router: Router) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.projectService.getAllProjects().subscribe({
      next: (data) => {
        this.projects = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Erreur lors du chargement des projets';
        this.isLoading = false;
        console.error('Error loading projects:', error);
      }
    });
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
  // Vérifier seulement le titre
  if (!this.newProject.title?.trim()) {
    this.errorMessage = 'Le titre du projet est obligatoire';
    return;
  }

  // Si description vide ou juste des espaces, on met null
  if (!this.newProject.description?.trim()) {
    this.newProject.description = null;
  }

  this.isLoading = true;
  this.errorMessage = '';

  this.projectService.createProject(this.newProject).subscribe({
    next: (project) => {
      this.projects.unshift(project);
      this.successMessage = 'Projet créé avec succès!';
      this.isLoading = false;

      setTimeout(() => {
        this.closeModal();
        this.successMessage = '';
      }, 1500);
    },
    error: (error) => {
      this.errorMessage = 'Erreur lors de la création du projet';
      this.isLoading = false;
      console.error('Error creating project:', error);
    }
  });
}

deleteProject(id: number | undefined): void {
  if (!id) return;

  if (confirm('Êtes-vous sûr de vouloir supprimer ce projet?')) {
    this.projectService.deleteProject(id).subscribe({
      next: () => { // pas de response à parser
        this.projects = this.projects.filter(p => p.id !== id);
        this.successMessage = 'Projet supprimé avec succès!';
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (error) => {
        this.errorMessage = 'Erreur lors de la suppression du projet';
        console.error('Error deleting project:', error);
      }
    });
  }
}


goToProject(id?: number) {
    console.log("sss",id)
  if (!id) return; // ne fait rien si id est undefined
  this.router.navigate(['/project', id]);
  console.log("sss")
}



}
