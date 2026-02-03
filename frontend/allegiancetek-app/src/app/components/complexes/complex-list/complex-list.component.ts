import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ComplexService } from '../../../services/complex.service';
import { AuthService } from '../../../services/auth.service';
import { ResidentialComplex } from '../../../models/complex.model';

@Component({
  selector: 'app-complex-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './complex-list.component.html',
  styleUrl: './complex-list.component.scss'
})
export class ComplexListComponent implements OnInit {
  complexes: ResidentialComplex[] = [];
  searchTerm = '';
  currentPage = 1;
  totalPages = 1;
  total = 0;
  isLoading = false;
  selectedComplex: ResidentialComplex | null = null;

  constructor(
    private complexService: ComplexService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadComplexes();
  }

  loadComplexes(): void {
    this.isLoading = true;
    this.complexService.getComplexes(this.currentPage, 10, this.searchTerm).subscribe({
      next: (response) => {
        this.complexes = response.complexes;
        this.totalPages = response.pages;
        this.total = response.total;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading complexes:', err);
        this.isLoading = false;
      }
    });
  }

  onSearch(): void {
    this.currentPage = 1;
    this.loadComplexes();
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadComplexes();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadComplexes();
    }
  }

  viewDetails(complex: ResidentialComplex): void {
    this.selectedComplex = complex;
  }

  closeDetails(): void {
    this.selectedComplex = null;
  }
}
