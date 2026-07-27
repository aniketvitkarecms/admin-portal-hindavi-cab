import { Routes } from '@angular/router';
import { authGuard, guestGuard, permissionGuard } from './core/auth.guards';
export const routes: Routes = [
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./features/login.component').then((m) => m.LoginComponent),
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./layout/admin-layout.component').then(
        (m) => m.AdminLayoutComponent,
      ),
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard.component').then(
            (m) => m.DashboardComponent,
          ),
      },
      {
        path: 'properties',
        canActivate: [permissionGuard],
        data: { permission: 'properties.view' },
        loadComponent: () =>
          import('./features/properties.component').then(
            (m) => m.PropertiesComponent,
          ),
      },
      {
        path: 'properties/new',
        canActivate: [permissionGuard],
        data: { permission: 'properties.edit' },
        loadComponent: () =>
          import('./features/property-form.component').then(
            (m) => m.PropertyFormComponent,
          ),
      },
      {
        path: 'properties/:id',
        canActivate: [permissionGuard],
        data: { permission: 'properties.edit' },
        loadComponent: () =>
          import('./features/property-form.component').then(
            (m) => m.PropertyFormComponent,
          ),
      },
      {
        path: 'content/:section',
        canActivate: [permissionGuard],
        data: { permission: 'content.manage' },
        loadComponent: () =>
          import('./features/content-manager.component').then(
            (m) => m.ContentManagerComponent,
          ),
      },
      {
        path: 'services',
        canActivate: [permissionGuard],
        data: { permission: 'services.manage', kind: 'Services' },
        loadComponent: () =>
          import('./features/catalog-manager.component').then(
            (m) => m.CatalogManagerComponent,
          ),
      },
      {
        path: 'resources',
        canActivate: [permissionGuard],
        data: { permission: 'resources.manage', kind: 'Resources' },
        loadComponent: () =>
          import('./features/catalog-manager.component').then(
            (m) => m.CatalogManagerComponent,
          ),
      },
      {
        path: 'leads',
        canActivate: [permissionGuard],
        data: { permission: 'leads.view' },
        loadComponent: () =>
          import('./features/leads.component').then((m) => m.LeadsComponent),
      },
      {
        path: 'settings',
        canActivate: [permissionGuard],
        data: { permission: 'settings.manage' },
        loadComponent: () =>
          import('./features/settings.component').then(
            (m) => m.SettingsComponent,
          ),
      },
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
    ],
  },
  { path: '**', redirectTo: '' },
];
