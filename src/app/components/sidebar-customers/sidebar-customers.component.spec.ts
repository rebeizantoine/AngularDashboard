import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SidebarCustomersComponent } from './sidebar-customers.component';

describe('SidebarCustomersComponent', () => {
  let component: SidebarCustomersComponent;
  let fixture: ComponentFixture<SidebarCustomersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarCustomersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SidebarCustomersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
