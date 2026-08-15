import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../services/dashboard.service';
import { DashboardDto } from '../models/dashboard.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard">
      <div class="page-header">
        <h1>Dashboard</h1>
        <p>Overview of your volunteer coordination system</p>
      </div>

      <div class="stats-grid" *ngIf="stats">
        <div class="stat-card volunteers">
          <div class="stat-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ stats.totalVolunteers }}</span>
            <span class="stat-label">Total Volunteers</span>
          </div>
          <div class="stat-decoration"></div>
        </div>

        <div class="stat-card events">
          <div class="stat-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ stats.totalEvents }}</span>
            <span class="stat-label">Total Events</span>
          </div>
          <div class="stat-decoration"></div>
        </div>

        <div class="stat-card pending">
          <div class="stat-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ stats.pendingTasks }}</span>
            <span class="stat-label">Pending Tasks</span>
          </div>
          <div class="stat-decoration"></div>
        </div>

        <div class="stat-card completed">
          <div class="stat-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ stats.completedTasks }}</span>
            <span class="stat-label">Completed Tasks</span>
          </div>
          <div class="stat-decoration"></div>
        </div>
      </div>

      <div class="loading-state" *ngIf="!stats">
        <div class="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    </div>
  `,
  styles: [`
    .dashboard { animation: fadeIn 0.4s ease; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
    .page-header { margin-bottom: 32px; }
    .page-header h1 { color: #fff; font-size: 1.75rem; font-weight: 700; margin: 0 0 6px; }
    .page-header p { color: rgba(255,255,255,0.4); font-size: 0.925rem; margin: 0; }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 20px;
    }
    .stat-card {
      position: relative;
      background: rgba(26,26,46,0.6);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 16px;
      padding: 24px;
      display: flex;
      align-items: flex-start;
      gap: 16px;
      overflow: hidden;
      transition: all 0.3s ease;
    }
    .stat-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 40px rgba(0,0,0,0.3);
    }
    .stat-decoration {
      position: absolute;
      top: -50%;
      right: -30%;
      width: 180px;
      height: 180px;
      border-radius: 50%;
      opacity: 0.06;
    }
    .stat-card.volunteers .stat-decoration { background: #667eea; }
    .stat-card.events .stat-decoration { background: #f59e0b; }
    .stat-card.pending .stat-decoration { background: #f97316; }
    .stat-card.completed .stat-decoration { background: #10b981; }
    .stat-icon {
      width: 52px;
      height: 52px;
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .stat-card.volunteers .stat-icon { background: rgba(102,126,234,0.15); color: #667eea; }
    .stat-card.events .stat-icon { background: rgba(245,158,11,0.15); color: #f59e0b; }
    .stat-card.pending .stat-icon { background: rgba(249,115,22,0.15); color: #f97316; }
    .stat-card.completed .stat-icon { background: rgba(16,185,129,0.15); color: #10b981; }
    .stat-info { display: flex; flex-direction: column; gap: 4px; }
    .stat-value { font-size: 2rem; font-weight: 800; color: #fff; line-height: 1; }
    .stat-label { color: rgba(255,255,255,0.45); font-size: 0.85rem; font-weight: 500; }
    .loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 60px;
      color: rgba(255,255,255,0.4);
    }
    .spinner {
      width: 36px;
      height: 36px;
      border: 4px solid rgba(255,255,255,0.1);
      border-top-color: #667eea;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      margin-bottom: 16px;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
  `]
})
export class DashboardComponent implements OnInit {
  stats: DashboardDto | null = null;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.dashboardService.getStats().subscribe({
      next: (data) => this.stats = data,
      error: () => this.stats = { totalVolunteers: 0, totalEvents: 0, pendingTasks: 0, completedTasks: 0 }
    });
  }
}
