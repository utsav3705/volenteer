import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';
import { LayoutComponent } from './layout/layout.component';
import { LoginComponent } from './auth/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { EventListComponent } from './events/event-list.component';
import { EventFormComponent } from './events/event-form.component';
import { VolunteerListComponent } from './volunteers/volunteer-list.component';
import { VolunteerFormComponent } from './volunteers/volunteer-form.component';
import { TaskListComponent } from './tasks/task-list.component';
import { TaskFormComponent } from './tasks/task-form.component';
import { MyTasksComponent } from './tasks/my-tasks.component';
import { AdminPanelComponent } from './admin/admin-panel.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'events', component: EventListComponent },
      { path: 'events/new', component: EventFormComponent, canActivate: [roleGuard('Admin', 'Organizer')] },
      { path: 'events/edit/:id', component: EventFormComponent, canActivate: [roleGuard('Admin', 'Organizer')] },
      { path: 'volunteers', component: VolunteerListComponent, canActivate: [roleGuard('Admin', 'Organizer')] },
      { path: 'volunteers/new', component: VolunteerFormComponent, canActivate: [roleGuard('Admin')] },
      { path: 'volunteers/edit/:id', component: VolunteerFormComponent, canActivate: [roleGuard('Admin')] },
      { path: 'tasks', component: TaskListComponent, canActivate: [roleGuard('Admin', 'Organizer')] },
      { path: 'tasks/new', component: TaskFormComponent, canActivate: [roleGuard('Admin', 'Organizer')] },
      { path: 'my-tasks', component: MyTasksComponent, canActivate: [roleGuard('Volunteer')] },
      { path: 'admin', component: AdminPanelComponent, canActivate: [roleGuard('Admin')] },
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
