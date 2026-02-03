import { Routes } from '@angular/router';
import { authGuard, superAdminGuard, roleGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { 
    path: 'login', 
    loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [authGuard],
    children: [
      { 
        path: '', 
        loadComponent: () => import('./components/dashboard-home/dashboard-home.component').then(m => m.DashboardHomeComponent)
      },
      { 
        path: 'admins', 
        loadComponent: () => import('./components/admins/admin-list/admin-list.component').then(m => m.AdminListComponent)
      },
      { 
        path: 'admins/add', 
        loadComponent: () => import('./components/admins/admin-add/admin-add.component').then(m => m.AdminAddComponent),
        canActivate: [superAdminGuard]
      },
      { 
        path: 'complexes', 
        loadComponent: () => import('./components/complexes/complex-list/complex-list.component').then(m => m.ComplexListComponent)
      },
      { 
        path: 'complexes/add', 
        loadComponent: () => import('./components/complexes/complex-add/complex-add.component').then(m => m.ComplexAddComponent),
        canActivate: [roleGuard],
        data: { roles: ['super_admin', 'complex_admin'] }
      },
      { 
        path: 'buildings', 
        loadComponent: () => import('./components/buildings/building-list/building-list.component').then(m => m.BuildingListComponent)
      },
      { 
        path: 'buildings/add', 
        loadComponent: () => import('./components/buildings/building-add/building-add.component').then(m => m.BuildingAddComponent),
        canActivate: [roleGuard],
        data: { roles: ['super_admin', 'complex_admin'] }
      }
    ]
  },
  { path: '**', redirectTo: '/login' }
];
