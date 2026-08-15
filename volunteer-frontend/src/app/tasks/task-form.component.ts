import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TaskService } from '../services/task.service';
import { EventService } from '../services/event.service';
import { VolunteerService } from '../services/volunteer.service';
import { EventDto } from '../models/event.model';
import { VolunteerDto } from '../models/volunteer.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Assign Task</h1>
        <p>Assign a task to a volunteer for an event</p>
      </div>

      <div class="form-card">
        <form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="form-grid">
            <div class="form-group">
              <label for="eventID">Event</label>
              <select id="eventID" formControlName="eventID"
                      [class.invalid]="form.get('eventID')?.touched && form.get('eventID')?.invalid">
                <option value="" disabled>Select an event</option>
                <option *ngFor="let e of events" [value]="e.eventID">{{ e.eventName }}</option>
              </select>
              <span class="error" *ngIf="form.get('eventID')?.touched && form.get('eventID')?.errors?.['required']">Event is required</span>
            </div>

            <div class="form-group">
              <label for="volunteerID">Volunteer</label>
              <select id="volunteerID" formControlName="volunteerID"
                      [class.invalid]="form.get('volunteerID')?.touched && form.get('volunteerID')?.invalid">
                <option value="" disabled>Select a volunteer</option>
                <option *ngFor="let v of volunteers" [value]="v.volunteerID">{{ v.name }}</option>
              </select>
              <span class="error" *ngIf="form.get('volunteerID')?.touched && form.get('volunteerID')?.errors?.['required']">Volunteer is required</span>
            </div>

            <div class="form-group">
              <label for="taskName">Task Name</label>
              <input id="taskName" type="text" formControlName="taskName" placeholder="Enter task name"
                     [class.invalid]="form.get('taskName')?.touched && form.get('taskName')?.invalid">
              <span class="error" *ngIf="form.get('taskName')?.touched && form.get('taskName')?.errors?.['required']">Task name is required</span>
            </div>

            <div class="form-group full-width">
              <label for="description">Description</label>
              <textarea id="description" formControlName="description" placeholder="Enter task description" rows="3"></textarea>
            </div>
          </div>

          <div class="form-actions">
            <button type="button" class="btn-secondary" (click)="cancel()">Cancel</button>
            <button type="submit" class="btn-primary" [disabled]="loading">
              {{ loading ? 'Assigning...' : 'Assign Task' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .page { animation: fadeIn 0.4s ease; max-width: 720px; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
    .page-header { margin-bottom: 24px; }
    .page-header h1 { color: #fff; font-size: 1.75rem; font-weight: 700; margin: 0 0 4px; }
    .page-header p { color: rgba(255,255,255,0.4); margin: 0; font-size: 0.9rem; }
    .form-card {
      background: rgba(26,26,46,0.6); backdrop-filter: blur(12px);
      border: 1px solid rgba(255,255,255,0.06); border-radius: 16px; padding: 32px;
    }
    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .form-group.full-width { grid-column: 1 / -1; }
    .form-group label {
      display: block; color: rgba(255,255,255,0.6); font-size: 0.85rem; font-weight: 500; margin-bottom: 8px;
    }
    .form-group input, .form-group textarea, .form-group select {
      width: 100%; padding: 12px 16px; background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.1); border-radius: 10px;
      color: #fff; font-size: 0.925rem; outline: none; transition: all 0.2s ease;
      box-sizing: border-box; font-family: inherit;
    }
    .form-group select option { background: #1a1a2e; color: #fff; }
    .form-group input:focus, .form-group textarea:focus, .form-group select:focus {
      border-color: #667eea; box-shadow: 0 0 0 3px rgba(102,126,234,0.15);
    }
    .form-group input.invalid, .form-group select.invalid { border-color: #ef4444; }
    .error { color: #ef4444; font-size: 0.8rem; margin-top: 6px; display: block; }
    .form-actions {
      display: flex; justify-content: flex-end; gap: 12px; margin-top: 28px;
      padding-top: 24px; border-top: 1px solid rgba(255,255,255,0.06);
    }
    .btn-primary {
      padding: 10px 24px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border: none; border-radius: 10px; color: #fff; font-size: 0.875rem;
      font-weight: 600; cursor: pointer; transition: all 0.2s ease;
    }
    .btn-primary:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(102,126,234,0.35); }
    .btn-primary:disabled { opacity: 0.7; cursor: not-allowed; }
    .btn-secondary {
      padding: 10px 24px; background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.1); border-radius: 10px;
      color: rgba(255,255,255,0.7); font-size: 0.875rem; font-weight: 500; cursor: pointer;
      transition: all 0.2s ease;
    }
    .btn-secondary:hover { background: rgba(255,255,255,0.1); }
  `]
})
export class TaskFormComponent implements OnInit {
  form: FormGroup;
  events: EventDto[] = [];
  volunteers: VolunteerDto[] = [];
  loading = false;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private eventService: EventService,
    private volunteerService: VolunteerService,
    private router: Router
  ) {
    this.form = this.fb.group({
      eventID: ['', Validators.required],
      volunteerID: ['', Validators.required],
      taskName: ['', Validators.required],
      description: ['']
    });
  }

  ngOnInit(): void {
    this.eventService.getAll().subscribe({ next: (data) => this.events = data });
    this.volunteerService.getAll().subscribe({ next: (data) => this.volunteers = data });
  }

  onSubmit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    const dto = {
      ...this.form.value,
      eventID: +this.form.value.eventID,
      volunteerID: +this.form.value.volunteerID
    };
    this.taskService.create(dto).subscribe({
      next: () => { this.loading = false; this.router.navigate(['/tasks']); },
      error: () => this.loading = false
    });
  }

  cancel(): void { this.router.navigate(['/tasks']); }
}
