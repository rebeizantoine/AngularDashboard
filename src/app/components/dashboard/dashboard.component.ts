import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { StatCardComponent } from '../../components/stat-card/stat-card.component';
import { SalesChartComponent } from '../../components/sales-chart/sales-chart.component';
import { SalesPieComponent } from '../../components/sales-pie/sales-pie.component';
import { SidebarDashboardComponent } from '../sidebar-dashboard/sidebar-dashboard.component';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    StatCardComponent,
    SalesChartComponent,
    SalesPieComponent,
    SidebarDashboardComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent {}
