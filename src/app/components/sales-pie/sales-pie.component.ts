import { Component } from '@angular/core';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration, ChartType } from 'chart.js';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sales-pie',
  standalone: true,
  imports: [CommonModule, NgChartsModule],
  templateUrl: './sales-pie.component.html',
  styleUrls: ['./sales-pie.component.scss'],
})
export class SalesPieComponent {
  pieChartData: ChartConfiguration<'pie'>['data'] = {
    labels: ['Electronics', 'Clothing', 'Home', 'Toys'],
    datasets: [
      {
        data: [35, 25, 20, 20],
        backgroundColor: ['#42a5f5', '#66bb6a', '#ffa726', '#ab47bc'],
      },
    ],
  };

  pieChartType: ChartType = 'pie';
}
