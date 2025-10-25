import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar-customers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar-customers.component.html',
  styleUrls: ['./sidebar-customers.component.scss'],
})
export class SidebarCustomersComponent {
  customers = [
    { name: 'John Doe', email: 'john@example.com', initials: 'JD' },
    { name: 'Jane Smith', email: 'jane@example.com', initials: 'JS' },
    { name: 'Alice Johnson', email: 'alice@example.com', initials: 'AJ' },
  ];
}
