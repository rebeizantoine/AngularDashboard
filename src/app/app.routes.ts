import { Routes } from '@angular/router';
import { LayoutComponent } from './components/layout/layout.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { SidebarSalesComponent } from './components/sidebar-sales/sidebar-sales.component';
import { SidebarCustomersComponent } from './components/sidebar-customers/sidebar-customers.component';
import { SidebarSettingsComponent } from './components/sidebar-settings/sidebar-settings.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'sales', component: SidebarSalesComponent },
      { path: 'customers', component: SidebarCustomersComponent },
      { path: 'settings', component: SidebarSettingsComponent },
    ],
  },
  { path: '**', redirectTo: '/dashboard' },
];
