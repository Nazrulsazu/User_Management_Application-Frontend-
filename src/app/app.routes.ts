// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { LoginComponent } from '../login/login';
import { UsersListComponent } from '../users-list/users-list';
import { RegisterComponent } from '../register/register';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'users', component: UsersListComponent },
  {path: 'register', component: RegisterComponent}
];
