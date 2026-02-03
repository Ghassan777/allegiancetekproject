import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { BuildingService } from '../../../services/building.service';
import { ComplexService } from '../../../services/complex.service';
import { ResidentialComplex } from '../../../models/complex.model';

@Component({
  selector: 'app-building-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './building-add.component.html',
  styleUrl: './building-add.component.scss'
})
export class BuildingAddComponent implements OnInit {
  buildingForm: FormGroup;
  complexes: ResidentialComplex[] = [];
  errorMessage = '';
  isLoading = false;
  createAdmin = false;

  civilities = ['Mr', 'Mrs', 'Ms', 'Dr'];

  constructor(
    private fb: FormBuilder,
    private buildingService: BuildingService,
    private complexService: ComplexService,
    public router: Router
  ) {
    this.buildingForm = this.fb.group({
      name: ['', Validators.required],
      complex_id: ['', Validators.required],
      create_admin: [false],
      admin_civility: [''],
      admin_first_name: [''],
      admin_last_name: [''],
      admin_email: [''],
      admin_phone: [''],
      admin_password: ['']
    });
  }

  ngOnInit(): void {
    this.loadComplexes();
  }

  loadComplexes(): void {
    this.complexService.getComplexes(1, 100).subscribe({
      next: (response) => {
        this.complexes = response.complexes;
      },
      error: (err) => {
        console.error('Error loading complexes:', err);
      }
    });
  }

  onCreateAdminChange(): void {
    this.createAdmin = this.buildingForm.get('create_admin')?.value;
    
    if (this.createAdmin) {
      this.buildingForm.get('admin_first_name')?.setValidators(Validators.required);
      this.buildingForm.get('admin_last_name')?.setValidators(Validators.required);
      this.buildingForm.get('admin_email')?.setValidators([Validators.required, Validators.email]);
      this.buildingForm.get('admin_password')?.setValidators([Validators.required, Validators.minLength(6)]);
    } else {
      this.buildingForm.get('admin_first_name')?.clearValidators();
      this.buildingForm.get('admin_last_name')?.clearValidators();
      this.buildingForm.get('admin_email')?.clearValidators();
      this.buildingForm.get('admin_password')?.clearValidators();
    }
    
    this.buildingForm.get('admin_first_name')?.updateValueAndValidity();
    this.buildingForm.get('admin_last_name')?.updateValueAndValidity();
    this.buildingForm.get('admin_email')?.updateValueAndValidity();
    this.buildingForm.get('admin_password')?.updateValueAndValidity();
  }

  onSubmit(): void {
    if (this.buildingForm.invalid) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const formData = {
      ...this.buildingForm.value,
      complex_id: Number(this.buildingForm.value.complex_id)
    };

    this.buildingService.createBuilding(formData).subscribe({
      next: () => {
        this.router.navigate(['/dashboard/buildings']);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.error || 'Failed to create building.';
      }
    });
  }
}
