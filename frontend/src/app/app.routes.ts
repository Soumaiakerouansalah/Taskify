import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { ProjectComponent } from './components/project-component/project-component';
import { ProjectDetailComponent } from './components/project-detail-component/project-detail-component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'projects', component: ProjectComponent },
  { path: 'project/:id', component: ProjectDetailComponent }, // <-- route detail projet
];
