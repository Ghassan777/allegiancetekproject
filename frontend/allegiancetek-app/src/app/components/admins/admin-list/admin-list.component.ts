import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AdminService } from '../../../services/admin.service';
import { AuthService } from '../../../services/auth.service';
import { Admin } from '../../../models/admin.model';

@Component({
  selector: 'app-admin-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './admin-list.component.html',
  styleUrl: './admin-list.component.scss'
})
export class AdminListComponent implements OnInit {
  admins: Admin[] = [];
  searchTerm = '';
  currentPage = 1;
  totalPages = 1;
  total = 0;
  isLoading = false;

  constructor(
    private adminService: AdminService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadAdmins();
  }

  loadAdmins(): void {
    this.isLoading = true;
    this.adminService.getAdmins(this.currentPage, 10, this.searchTerm).subscribe({
      next: (response) => {
        this.admins = response.admins;
        this.totalPages = response.pages;
        this.total = response.total;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading admins:', err);
        this.isLoading = false;
      }
    });
  }

  onSearch(): void {
    this.currentPage = 1;
    this.loadAdmins();
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadAdmins();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadAdmins();
    }
  }

  getRoleBadgeClass(role: string): string {
    switch (role) {
      case 'super_admin': return 'badge-super';
      case 'complex_admin': return 'badge-complex';
      case 'building_admin': return 'badge-building';
      default: return '';
    }
  }
}
