import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EventService } from '../services/event.service';

@Component({
  selector: 'app-event-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>{{ isEdit ? 'Edit Event' : 'Create Event' }}</h1>
        <p>{{ isEdit ? 'Update event details' : 'Fill in the details to create a new event' }}</p>
      </div>

      <div class="form-card">
        <form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="form-grid">
            <div class="form-group">
              <label for="eventName">Event Name</label>
              <input id="eventName" type="text" formControlName="eventName" placeholder="Enter event name"
                     [class.invalid]="form.get('eventName')?.touched && form.get('eventName')?.invalid">
              <span class="error" *ngIf="form.get('eventName')?.touched && form.get('eventName')?.errors?.['required']">
                Event name is required
              </span>
            </div>

            <div class="form-group">
              <label for="location">Location</label>
              <input id="location" type="text" formControlName="location" placeholder="Enter location"
                     [class.invalid]="form.get('location')?.touched && form.get('location')?.invalid">
              <span class="error" *ngIf="form.get('location')?.touched && form.get('location')?.errors?.['required']">
                Location is required
              </span>
            </div>

            <div class="form-group">
              <label for="date">Date</label>
              <input id="date" type="datetime-local" formControlName="date"
                     [class.invalid]="form.get('date')?.touched && form.get('date')?.invalid">
              <span class="error" *ngIf="form.get('date')?.touched && form.get('date')?.errors?.['required']">
                Date is required
              </span>
            </div>

            <div class="form-group full-width">
              <label for="description">Description</label>
              <textarea id="description" formControlName="description" placeholder="Enter event description" rows="4"
                        [class.invalid]="form.get('description')?.touched && form.get('description')?.invalid"></textarea>
              <span class="error" *ngIf="form.get('description')?.touched && form.get('description')?.errors?.['required']">
                Description is required
              </span>
            </div>
          </div>

          <div class="form-actions">
            <button type="button" class="btn-secondary" (click)="cancel()">Cancel</button>
            <button type="submit" class="btn-primary" [disabled]="loading">
              {{ loading ? 'Saving...' : (isEdit ? 'Update Event' : 'Create Event') }}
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
    .form-group input:focus, .form-group textarea:focus, .form-group select:focus {
      border-color: #667eea; box-shadow: 0 0 0 3px rgba(102,126,234,0.15);
    }
    .form-group input.invalid, .form-group textarea.invalid {
      border-color: #ef4444;
    }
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
export class EventFormComponent implements OnInit {
  form: FormGroup;
  isEdit = false;
  editId = 0;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private eventService: EventService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      eventName: ['', Validators.required],
      description: ['', Validators.required],
      date: ['', Validators.required],
      location: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.editId = +id;
      this.eventService.getById(this.editId).subscribe({
        next: (ev) => {
          this.form.patchValue({
            eventName: ev.eventName,
            description: ev.description,
            date: new Date(ev.date).toISOString().slice(0, 16),
            location: ev.location
          });
        }
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    const dto = this.form.value;
    const obs = this.isEdit
      ? this.eventService.update(this.editId, dto)
      : this.eventService.create(dto);
    obs.subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/events']);
      },
      error: () => this.loading = false
    });
  }

  cancel(): void {
    this.router.navigate(['/events']);
  }
}
