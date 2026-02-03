import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ComplexService } from '../../../services/complex.service';

@Component({
  selector: 'app-complex-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './complex-add.component.html',
  styleUrl: './complex-add.component.scss'
})
export class ComplexAddComponent {
  complexForm: FormGroup;
  errorMessage = '';
  isLoading = false;
  createAdmin = false;

  civilities = ['Mr', 'Mrs', 'Ms', 'Dr'];

  constructor(
    private fb: FormBuilder,
    private complexService: ComplexService,
    public router: Router
  ) {
    this.complexForm = this.fb.group({
      identity: ['', Validators.required],
      address: [''],
      campaign_info: [''],
      create_admin: [false],
      admin_civility: [''],
      admin_first_name: [''],
      admin_last_name: [''],
      admin_email: [''],
      admin_phone: [''],
      admin_password: ['']
    });
  }

  onCreateAdminChange(): void {
    this.createAdmin = this.complexForm.get('create_admin')?.value;
    
    if (this.createAdmin) {
      this.complexForm.get('admin_first_name')?.setValidators(Validators.required);
      this.complexForm.get('admin_last_name')?.setValidators(Validators.required);
      this.complexForm.get('admin_email')?.setValidators([Validators.required, Validators.email]);
      this.complexForm.get('admin_password')?.setValidators([Validators.required, Validators.minLength(6)]);
    } else {
      this.complexForm.get('admin_first_name')?.clearValidators();
      this.complexForm.get('admin_last_name')?.clearValidators();
      this.complexForm.get('admin_email')?.clearValidators();
      this.complexForm.get('admin_password')?.clearValidators();
    }
    
    this.complexForm.get('admin_first_name')?.updateValueAndValidity();
    this.complexForm.get('admin_last_name')?.updateValueAndValidity();
    this.complexForm.get('admin_email')?.updateValueAndValidity();
    this.complexForm.get('admin_password')?.updateValueAndValidity();
  }

  onSubmit(): void {
    if (this.complexForm.invalid) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.complexService.createComplex(this.complexForm.value).subscribe({
      next: () => {
        this.router.navigate(['/dashboard/complexes']);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.error || 'Failed to create complex.';
      }
    });
  }
}
