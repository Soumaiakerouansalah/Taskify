import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Project, ProjectService } from '../../services/ProjectService/project-service';
import { TaskService } from '../../services/Task/task';
import { Task } from '../../models/task.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-project-detail',
  templateUrl: './project-detail-component.html',
  styleUrls: ['./project-detail-component.css'], // Décommentez pour utiliser le CSS
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
  ],
})
export class ProjectDetailComponent implements OnInit {
  project!: Project;
  tasks: Task[] = [];
  newTask: Partial<Task> = {
    title: '',
    description: '',
    dueDate: undefined,
    completed: false
  };
  successMessage = '';
  errorMessage = '';
  progress = 0;
  showAddTask = false; // Pour afficher/masquer le formulaire

  constructor(
    private route: ActivatedRoute,
    private router: Router, // Ajouté pour la navigation
    private projectService: ProjectService,
    private taskService: TaskService
  ) {}

  ngOnInit(): void {
    const projectId = Number(this.route.snapshot.paramMap.get('id'));
    if (projectId) {
      this.loadProject(projectId);
      this.loadTasks(projectId);
    } else {
      this.errorMessage = 'ID du projet invalide';
    }
  }

  loadProject(id: number) {
    this.projectService.getProjectById(id).subscribe({
      next: (data) => {
        this.project = data;
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors du chargement du projet';
        console.error(err);
      }
    });
  }

  loadTasks(projectId: number) {
    this.taskService.getTasksByProject(projectId).subscribe({
      next: (data) => {
        this.tasks = data;
        this.calculateProgress();
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors du chargement des tâches';
        console.error(err);
      }
    });
  }

  // Nouvelle méthode pour basculer l'affichage du formulaire
  toggleAddTask() {
    this.showAddTask = !this.showAddTask;
    // Réinitialiser les messages quand on ouvre/ferme le formulaire
    if (this.showAddTask) {
      this.successMessage = '';
      this.errorMessage = '';
    }
  }

  addTask() {
    if (!this.project || !this.newTask.title) {
      this.errorMessage = 'Le titre de la tâche est requis';
      return;
    }

    this.taskService.createTask(this.project.id!, this.newTask).subscribe({
      next: (task) => {
        this.tasks.push(task);
        // Réinitialiser le formulaire
        this.newTask = {
          title: '',
          description: '',
          dueDate: undefined,
          completed: false
        };
        this.successMessage = 'Tâche ajoutée avec succès!';
        this.errorMessage = '';
        this.showAddTask = false; // Fermer le formulaire après ajout
        this.calculateProgress();
        
        // Effacer le message après 3 secondes
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors de l\'ajout de la tâche';
        this.successMessage = '';
        console.error(err);
      }
    });
  }

markTaskCompleted(task: Task) {
  if (!task.id || task.completed) return; // si pas d'id ou déjà terminée, on ne fait rien

  this.taskService.updateTask(task.id).subscribe({
    next: () => {
      // mettre à jour localement seulement après succès
      task.completed = true;
      this.calculateProgress();
      this.successMessage = 'Tâche marquée comme terminée';
      setTimeout(() => this.successMessage = '', 2000);
    },
    error: (err) => {
      this.errorMessage = 'Erreur lors de la mise à jour';
      console.error(err);
      setTimeout(() => this.errorMessage = '', 3000);
    }
  });
}


  deleteTask(taskId: number) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) return;

    this.taskService.deleteTask(taskId).subscribe({
      next: () => {
        this.tasks = this.tasks.filter(t => t.id !== taskId);
        this.successMessage = 'Tâche supprimée avec succès';
        this.calculateProgress();
        
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors de la suppression de la tâche';
        console.error(err);
        
        setTimeout(() => {
          this.errorMessage = '';
        }, 3000);
      }
    });
  }

  calculateProgress() {
    this.progress = this.tasks.length
      ? Math.round((this.tasks.filter(t => t.completed).length / this.tasks.length) * 100)
      : 0;
  }

  // Nouvelle méthode pour obtenir le nombre de tâches complétées
  getCompletedTasksCount(): number {
    return this.tasks.filter(t => t.completed).length;
  }

  // Nouvelle méthode pour revenir à la liste des projets
  goBack() {
    this.router.navigate(['/projects']); // Ajustez le chemin selon votre routing
  }
}