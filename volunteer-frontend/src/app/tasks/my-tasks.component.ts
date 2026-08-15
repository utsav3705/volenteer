import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../services/task.service';
import { VolunteerService } from '../services/volunteer.service';
import { AuthService } from '../services/auth.service';
import { TaskDto } from '../models/task.model';

@Component({
  selector: 'app-my-tasks',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>My Tasks</h1>
        <p>View and update your assigned tasks</p>
      </div>

      <div class="tasks-grid" *ngIf="tasks.length > 0">
        <div class="task-card" *ngFor="let task of tasks" [ngClass]="getStatusClass(task.status)">
          <div class="task-header">
            <h3>{{ task.taskName }}</h3>
            <span class="status-badge" [ngClass]="getStatusClass(task.status)">{{ task.status }}</span>
          </div>
          <p class="task-desc">{{ task.description || 'No description' }}</p>
          <div class="task-meta">
            <div class="meta-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              {{ task.eventName }}
            </div>
          </div>
          <div class="task-actions">
            <button *ngIf="task.status === 'Assigned'" class="action-btn start"
                    (click)="updateStatus(task.taskID, 'In Progress')">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
              Start Working
            </button>
            <button *ngIf="task.status === 'In Progress'" class="action-btn complete"
                    (click)="updateStatus(task.taskID, 'Completed')">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              Mark Complete
            </button>
            <span *ngIf="task.status === 'Completed'" class="completed-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
              Completed
            </span>
          </div>
        </div>
      </div>

      <div class="empty-state" *ngIf="tasks.length === 0 && !loading">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
        </svg>
        <h3>No tasks assigned</h3>
        <p>You don't have any tasks assigned yet.</p>
      </div>

      <div class="loading-state" *ngIf="loading">
        <div class="spinner"></div>
        <p>Loading your tasks...</p>
      </div>
    </div>
  `,
  styles: [`
    .page { animation: fadeIn 0.4s ease; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
    .page-header { margin-bottom: 24px; }
    .page-header h1 { color: #fff; font-size: 1.75rem; font-weight: 700; margin: 0 0 4px; }
    .page-header p { color: rgba(255,255,255,0.4); margin: 0; font-size: 0.9rem; }
    .tasks-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 16px; }
    .task-card {
      background: rgba(26,26,46,0.6); backdrop-filter: blur(12px);
      border: 1px solid rgba(255,255,255,0.06); border-radius: 16px; padding: 24px;
      transition: all 0.3s ease;
    }
    .task-card:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(0,0,0,0.3); }
    .task-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; }
    .task-header h3 { color: #fff; font-size: 1.05rem; font-weight: 600; margin: 0; }
    .status-badge {
      padding: 4px 12px; border-radius: 20px; font-size: 0.7rem; font-weight: 600; text-transform: uppercase; white-space: nowrap;
    }
    .status-badge.assigned { background: rgba(102,126,234,0.15); color: #667eea; border: 1px solid rgba(102,126,234,0.25); }
    .status-badge.inprogress { background: rgba(245,158,11,0.15); color: #f59e0b; border: 1px solid rgba(245,158,11,0.25); }
    .status-badge.completed { background: rgba(16,185,129,0.15); color: #10b981; border: 1px solid rgba(16,185,129,0.25); }
    .task-desc { color: rgba(255,255,255,0.45); font-size: 0.875rem; margin: 0 0 16px; line-height: 1.5; }
    .task-meta { display: flex; gap: 16px; margin-bottom: 16px; }
    .meta-item {
      display: flex; align-items: center; gap: 6px;
      color: rgba(255,255,255,0.4); font-size: 0.8rem;
    }
    .task-actions { padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.06); }
    .action-btn {
      display: inline-flex; align-items: center; gap: 8px; padding: 8px 18px;
      border: none; border-radius: 8px; font-size: 0.825rem; font-weight: 600;
      cursor: pointer; transition: all 0.2s ease;
    }
    .action-btn.start { background: rgba(245,158,11,0.15); color: #f59e0b; }
    .action-btn.start:hover { background: rgba(245,158,11,0.25); }
    .action-btn.complete { background: rgba(16,185,129,0.15); color: #10b981; }
    .action-btn.complete:hover { background: rgba(16,185,129,0.25); }
    .completed-label {
      display: inline-flex; align-items: center; gap: 8px;
      color: #10b981; font-size: 0.825rem; font-weight: 600;
    }
    .empty-state {
      text-align: center; padding: 60px; color: rgba(255,255,255,0.3);
    }
    .empty-state svg { margin-bottom: 16px; opacity: 0.3; }
    .empty-state h3 { color: rgba(255,255,255,0.5); margin: 0 0 8px; }
    .empty-state p { margin: 0; font-size: 0.9rem; }
    .loading-state {
      display: flex; flex-direction: column; align-items: center; padding: 60px;
      color: rgba(255,255,255,0.4);
    }
    .spinner {
      width: 36px; height: 36px; border: 4px solid rgba(255,255,255,0.1);
      border-top-color: #667eea; border-radius: 50%; animation: spin 0.8s linear infinite;
      margin-bottom: 16px;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
  `]
})
export class MyTasksComponent implements OnInit {
  tasks: TaskDto[] = [];
  loading = true;

  constructor(
    private taskService: TaskService,
    private volunteerService: VolunteerService,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.loading = true;
    const userId = this.auth.getUserID();
    this.volunteerService.getByUserId(userId).subscribe({
      next: (volunteer) => {
        this.taskService.getByVolunteerId(volunteer.volunteerID).subscribe({
          next: (tasks) => {
            this.tasks = tasks.map(t => ({ ...t, status: this.normalizeStatus(t.status) }));
            this.loading = false;
          },
          error: () => { this.tasks = []; this.loading = false; }
        });
      },
      error: () => { this.tasks = []; this.loading = false; }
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

  updateStatus(taskId: number, newStatus: string): void {
    this.taskService.updateStatus(taskId, { status: newStatus }).subscribe({
      next: () => this.loadTasks(),
      error: (err) => { console.error('Failed to update task status:', err); this.loadTasks(); }
    });
  }
}
