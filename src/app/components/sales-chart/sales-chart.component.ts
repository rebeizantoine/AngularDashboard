import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgChartsModule } from 'ng2-charts';
import { SidebarDashboardComponent } from '../sidebar-dashboard/sidebar-dashboard.component';

@Component({
  selector: 'app-sales-chart',
  standalone: true,
  imports: [CommonModule, NgChartsModule, SidebarDashboardComponent],
  templateUrl: './sales-chart.component.html',
  styleUrls: ['./sales-chart.component.scss'],
})
export class SalesChartComponent {
  lineChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Revenue',
        data: [1200, 1900, 3000, 5000, 2300, 3400],
        borderColor: '#7a3a64',
        backgroundColor: 'rgba(122, 58, 100, 0.1)',
        fill: true,
        tension: 0.3,
      },
    ],
  };

  lineChartOptions = {
    responsive: true,
    plugins: {
      legend: { labels: { color: '#333' } },
    },
    scales: {
      x: { ticks: { color: '#555' }, grid: { color: '#eee' } },
      y: { ticks: { color: '#555' }, grid: { color: '#eee' } },
    },
  };
}
