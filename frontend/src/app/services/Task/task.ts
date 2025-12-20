import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Task } from '../../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private apiUrl = 'http://localhost:8083/api/tasks'; // adapte selon ton backend

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token'); // ou autre stockage du JWT
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  // Créer une tâche pour un projet
  createTask(projectId: number, task: Partial<Task>): Observable<Task> {
    return this.http.post<Task>(`${this.apiUrl}/project/${projectId}`, task, { headers: this.getHeaders() });
  }

  // Récupérer toutes les tâches d’un projet
  getTasksByProject(projectId: number): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.apiUrl}/project/${projectId}`, { headers: this.getHeaders() });
  }

// task.service.ts
updateTask(taskId: number): Observable<void> {
  return this.http.patch<void>(`${this.apiUrl}/complete/${taskId}`, null, {
    headers: this.getHeaders(),
    responseType: 'text' as 'json'
  });
}


deleteTask(taskId: number): Observable<string> {
  return this.http.delete(`${this.apiUrl}/complete/${taskId}`, { 
    headers: this.getHeaders(), 
    responseType: 'text'  
  });
}

}
