import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BuildingService } from '../../../services/building.service';
import { ComplexService } from '../../../services/complex.service';
import { AuthService } from '../../../services/auth.service';
import { Building } from '../../../models/building.model';
import { ResidentialComplex } from '../../../models/complex.model';

@Component({
  selector: 'app-building-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './building-list.component.html',
  styleUrl: './building-list.component.scss'
})
export class BuildingListComponent implements OnInit {
  buildings: Building[] = [];
  complexes: ResidentialComplex[] = [];
  selectedComplexId: number | null = null;
  currentPage = 1;
  totalPages = 1;
  total = 0;
  isLoading = false;

  constructor(
    private buildingService: BuildingService,
    private complexService: ComplexService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadComplexes();
    this.loadBuildings();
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

  loadBuildings(): void {
    this.isLoading = true;
    this.buildingService.getBuildings(
      this.currentPage, 
      10, 
      this.selectedComplexId || undefined
    ).subscribe({
      next: (response) => {
        this.buildings = response.buildings;
        this.totalPages = response.pages;
        this.total = response.total;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading buildings:', err);
        this.isLoading = false;
      }
    });
  }

  onFilterChange(): void {
    this.currentPage = 1;
    this.loadBuildings();
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadBuildings();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadBuildings();
    }
  }

  deleteBuilding(building: Building): void {
    if (confirm(`Are you sure you want to delete "${building.name}"?`)) {
      this.buildingService.deleteBuilding(building.id!).subscribe({
        next: () => {
          this.loadBuildings();
        },
        error: (err) => {
          console.error('Error deleting building:', err);
          alert('Failed to delete building');
        }
      });
    }
  }
}
