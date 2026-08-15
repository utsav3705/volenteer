import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user.service';
import { UserDto } from '../models/user.model';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <div>
          <h1>Admin Panel</h1>
          <p>Manage users and roles</p>
        </div>
      </div>

      <div class="table-card">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let user of users">
              <td class="id-cell">{{ user.userID }}</td>
              <td class="name-cell">{{ user.name }}</td>
              <td>{{ user.email }}</td>
              <td>
                <select class="role-select" [ngModel]="user.role" (ngModelChange)="updateRole(user.userID, $event)">
                  <option value="Admin">Admin</option>
                  <option value="Organizer">Organizer</option>
                  <option value="Volunteer">Volunteer</option>
                </select>
              </td>
              <td>
                <button class="btn-icon delete" (click)="deleteUser(user.userID)" title="Delete User">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                  </svg>
                </button>
              </td>
            </tr>
            <tr *ngIf="users.length === 0">
              <td colspan="5" class="empty-state">No users found.</td>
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
    .id-cell { color: rgba(255,255,255,0.35); }
    .name-cell { color: #fff; font-weight: 600; }
    .role-select {
      padding: 6px 12px; background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.12); border-radius: 8px;
      color: #fff; font-size: 0.85rem; outline: none; cursor: pointer;
    }
    .role-select option { background: #1a1a2e; color: #fff; }
    .role-select:focus { border-color: #667eea; }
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
export class AdminPanelComponent implements OnInit {
  users: UserDto[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void { this.loadUsers(); }

  loadUsers(): void {
    this.userService.getAll().subscribe({ next: (data) => this.users = data });
  }

  updateRole(userId: number, newRole: string): void {
    this.userService.updateRole(userId, newRole).subscribe({ next: () => this.loadUsers() });
  }

  deleteUser(userId: number): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.delete(userId).subscribe({ next: () => this.loadUsers() });
    }
  }
}
