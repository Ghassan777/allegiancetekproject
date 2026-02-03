import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AdminService } from '../../../services/admin.service';

@Component({
  selector: 'app-admin-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './admin-add.component.html',
  styleUrl: './admin-add.component.scss'
})
export class AdminAddComponent {
  adminForm: FormGroup;
  errorMessage = '';
  isLoading = false;

  civilities = ['Mr', 'Mrs', 'Ms', 'Dr'];
  roles = ['super_admin', 'complex_admin', 'building_admin'];
  statuses = ['active', 'inactive'];

  constructor(
    private fb: FormBuilder,
    private adminService: AdminService,
    public router: Router
  ) {
    this.adminForm = this.fb.group({
      civility: [''],
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      role: ['', Validators.required],
      status: ['active', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit(): void {
    if (this.adminForm.invalid) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.adminService.createAdmin(this.adminForm.value).subscribe({
      next: () => {
        this.router.navigate(['/dashboard/admins']);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.error || 'Failed to create admin.';
      }
    });
  }
}
