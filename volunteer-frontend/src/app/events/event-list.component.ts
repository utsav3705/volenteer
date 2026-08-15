import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EventService } from '../services/event.service';
import { EventDto } from '../models/event.model';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page">
      <div class="page-header">
        <div>
          <h1>Events</h1>
          <p>Manage your volunteer events</p>
        </div>
        <a *ngIf="auth.hasRole('Admin','Organizer')" routerLink="/events/new" class="btn-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          New Event
        </a>
      </div>

      <div class="table-card">
        <table>
          <thead>
            <tr>
              <th>Event Name</th>
              <th>Date</th>
              <th>Location</th>
              <th>Description</th>
              <th *ngIf="auth.hasRole('Admin','Organizer')">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let event of events">
              <td class="name-cell">{{ event.eventName }}</td>
              <td>{{ event.date | date:'mediumDate' }}</td>
              <td>{{ event.location }}</td>
              <td class="desc-cell">{{ event.description }}</td>
              <td *ngIf="auth.hasRole('Admin','Organizer')">
                <div class="actions">
                  <a [routerLink]="['/events/edit', event.eventID]" class="btn-icon edit" title="Edit">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                  </a>
                  <button class="btn-icon delete" (click)="deleteEvent(event.eventID)" title="Delete">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="3 6 5 6 21 6"/>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
            <tr *ngIf="events.length === 0">
              <td [attr.colspan]="auth.hasRole('Admin','Organizer') ? 5 : 4" class="empty-state">
                No events found. Create your first event!
              </td>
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
    .desc-cell { max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .actions { display: flex; gap: 8px; }
    .btn-icon {
      width: 34px; height: 34px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1);
      background: rgba(255,255,255,0.04); display: flex; align-items: center; justify-content: center;
      cursor: pointer; transition: all 0.2s ease; text-decoration: none;
    }
    .btn-icon.edit { color: #667eea; }
    .btn-icon.edit:hover { background: rgba(102,126,234,0.15); border-color: rgba(102,126,234,0.3); }
    .btn-icon.delete { color: #ef4444; }
    .btn-icon.delete:hover { background: rgba(239,68,68,0.15); border-color: rgba(239,68,68,0.3); }
    .empty-state { text-align: center; color: rgba(255,255,255,0.3); padding: 40px 20px !important; }
  `]
})
export class EventListComponent implements OnInit {
  events: EventDto[] = [];

  constructor(private eventService: EventService, public auth: AuthService) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents(): void {
    this.eventService.getAll().subscribe({ next: (data) => this.events = data });
  }

  deleteEvent(id: number): void {
    if (confirm('Are you sure you want to delete this event?')) {
      this.eventService.delete(id).subscribe({ next: () => this.loadEvents() });
    }
  }
}
