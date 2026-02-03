import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-home">
      <h1>Welcome to AllegianceTek Dashboard</h1>
      <p>Select an option from the sidebar to get started.</p>
      
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Admins</h3>
          <p>Manage system administrators</p>
        </div>
        <div class="stat-card">
          <h3>Residential Complexes</h3>
          <p>Manage residential complexes</p>
        </div>
        <div class="stat-card">
          <h3>Buildings</h3>
          <p>Manage buildings</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-home {
      h1 {
        color: #2c3e50;
        margin-bottom: 0.5rem;
      }
      
      p {
        color: #7f8c8d;
        margin-bottom: 2rem;
      }
    }
    
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
    }
    
    .stat-card {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
      
      h3 {
        color: #2c3e50;
        margin: 0 0 0.5rem;
      }
      
      p {
        color: #95a5a6;
        margin: 0;
      }
    }
  `]
})
export class DashboardHomeComponent {}
