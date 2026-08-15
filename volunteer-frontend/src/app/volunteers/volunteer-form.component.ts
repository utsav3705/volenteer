import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { VolunteerService } from '../services/volunteer.service';

@Component({
  selector: 'app-volunteer-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>{{ isEdit ? 'Edit Volunteer' : 'Add Volunteer' }}</h1>
        <p>{{ isEdit ? 'Update volunteer information' : 'Register a new volunteer' }}</p>
      </div>

      <div class="form-card">
        <form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="form-grid">
            <div class="form-group">
              <label for="name">Full Name</label>
              <input id="name" type="text" formControlName="name" placeholder="Enter full name"
                     [class.invalid]="form.get('name')?.touched && form.get('name')?.invalid">
              <span class="error" *ngIf="form.get('name')?.touched && form.get('name')?.errors?.['required']">Name is required</span>
            </div>

            <div class="form-group">
              <label for="email">Email</label>
              <input id="email" type="email" formControlName="email" placeholder="Enter email"
                     [class.invalid]="form.get('email')?.touched && form.get('email')?.invalid">
              <span class="error" *ngIf="form.get('email')?.touched && form.get('email')?.errors?.['required']">Email is required</span>
            </div>

            <div class="form-group">
              <label for="phone">Phone</label>
              <input id="phone" type="text" formControlName="phone" placeholder="Enter phone number">
            </div>

            <div class="form-group">
              <label for="skills">Skills</label>
              <input id="skills" type="text" formControlName="skills" placeholder="e.g. First Aid, Teaching">
            </div>
          </div>

          <div class="form-actions">
            <button type="button" class="btn-secondary" (click)="cancel()">Cancel</button>
            <button type="submit" class="btn-primary" [disabled]="loading">
              {{ loading ? 'Saving...' : (isEdit ? 'Update' : 'Add Volunteer') }}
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
    .form-group label {
      display: block; color: rgba(255,255,255,0.6); font-size: 0.85rem; font-weight: 500; margin-bottom: 8px;
    }
    .form-group input {
      width: 100%; padding: 12px 16px; background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.1); border-radius: 10px;
      color: #fff; font-size: 0.925rem; outline: none; transition: all 0.2s ease;
      box-sizing: border-box;
    }
    .form-group input:focus { border-color: #667eea; box-shadow: 0 0 0 3px rgba(102,126,234,0.15); }
    .form-group input.invalid { border-color: #ef4444; }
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
export class VolunteerFormComponent implements OnInit {
  form: FormGroup;
  isEdit = false;
  editId = 0;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private volunteerService: VolunteerService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      skills: ['']
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.editId = +id;
      this.volunteerService.getById(this.editId).subscribe({
        next: (v) => this.form.patchValue(v)
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    const dto = this.form.value;
    const obs = this.isEdit
      ? this.volunteerService.update(this.editId, dto)
      : this.volunteerService.create(dto);
    obs.subscribe({
      next: () => { this.loading = false; this.router.navigate(['/volunteers']); },
      error: () => this.loading = false
    });
  }

  cancel(): void { this.router.navigate(['/volunteers']); }
}
