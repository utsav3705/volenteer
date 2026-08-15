import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TaskService } from '../services/task.service';
import { TaskDto } from '../models/task.model';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page">
      <div class="page-header">
        <div>
          <h1>Tasks</h1>
          <p>Manage task assignments</p>
        </div>
        <a routerLink="/tasks/new" class="btn-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Assign Task
        </a>
      </div>

      <div class="table-card">
        <table>
          <thead>
            <tr>
              <th>Task Name</th>
              <th>Event</th>
              <th>Volunteer</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let task of tasks">
              <td class="name-cell">{{ task.taskName }}</td>
              <td>{{ task.eventName }}</td>
              <td>{{ task.volunteerName }}</td>
              <td>
                <span class="status-badge" [ngClass]="getStatusClass(task.status)">{{ task.status }}</span>
              </td>
              <td>
                <div class="actions">
                  <button class="btn-icon delete" (click)="deleteTask(task.taskID)" title="Delete">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="3 6 5 6 21 6"/>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
            <tr *ngIf="tasks.length === 0">
              <td colspan="5" class="empty-state">No tasks assigned yet.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .page { animation: fadeIn 0.4s ease; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
    .page-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px; }
    .page-header h1 { color: #fff; font-size: 1.75rem; font-weight: 700; margin: 0 0 4px; }
    .page-header p { color: rgba(255,255,255,0.4); margin: 0; font-size: 0.9rem; }
    .btn-primary {
      display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border: none; border-radius: 10px;
      color: #fff; font-size: 0.875rem; font-weight: 600; text-decoration: none; cursor: pointer;
      transition: all 0.2s ease;
    }
    .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(102,126,234,0.35); }
    .table-card {
      background: rgba(26,26,46,0.6); backdrop-filter: blur(12px);
      border: 1px solid rgba(255,255,255,0.06); border-radius: 16px; overflow: hidden;
    }
    table { width: 100%; border-collapse: collapse; }
    thead th {
      padding: 14px 20px; text-align: left; color: rgba(255,255,255,0.45);
      font-size: 0.8rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;
      border-bottom: 1px solid rgba(255,255,255,0.06); background: rgba(255,255,255,0.02);
    }
    tbody td {
      padding: 14px 20px; color: rgba(255,255,255,0.75); font-size: 0.9rem;
      border-bottom: 1px solid rgba(255,255,255,0.04);
    }
    tbody tr:hover { background: rgba(255,255,255,0.02); }
    .name-cell { color: #fff; font-weight: 600; }
    .status-badge {
      padding: 4px 12px; border-radius: 20px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase;
    }
    .status-badge.assigned { background: rgba(102,126,234,0.15); color: #667eea; border: 1px solid rgba(102,126,234,0.25); }
    .status-badge.inprogress { background: rgba(245,158,11,0.15); color: #f59e0b; border: 1px solid rgba(245,158,11,0.25); }
    .status-badge.completed { background: rgba(16,185,129,0.15); color: #10b981; border: 1px solid rgba(16,185,129,0.25); }
    .actions { display: flex; gap: 8px; }
    .btn-icon {
      width: 34px; height: 34px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1);
      background: rgba(255,255,255,0.04); display: flex; align-items: center; justify-content: center;
      cursor: pointer; transition: all 0.2s ease;
    }
    .btn-icon.delete { color: #ef4444; }
    .btn-icon.delete:hover { background: rgba(239,68,68,0.15); border-color: rgba(239,68,68,0.3); }
    .empty-state { text-align: center; color: rgba(255,255,255,0.3); padding: 40px 20px !important; }
  `]
})
export class TaskListComponent implements OnInit {
  tasks: TaskDto[] = [];

  constructor(private taskService: TaskService, public auth: AuthService) {}

  ngOnInit(): void { this.loadTasks(); }

  loadTasks(): void {
    this.taskService.getAll().subscribe({
      next: (data) => this.tasks = data.map(t => ({ ...t, status: this.normalizeStatus(t.status) }))
    });
  }

  normalizeStatus(status: string): string {
    const s = status.toLowerCase().replace(/\s+/g, '');
    if (s === 'assigned') return 'Assigned';
    if (s === 'inprogress') return 'In Progress';
    if (s === 'completed') return 'Completed';
    return status;
  }

  getStatusClass(status: string): string {
    return status.toLowerCase().replace(/\s+/g, '');
  }

  deleteTask(id: number): void {
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.delete(id).subscribe({ next: () => this.loadTasks() });
    }
  }
}
