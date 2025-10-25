import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalesPieComponent } from './sales-pie.component';

describe('SalesPieComponent', () => {
  let component: SalesPieComponent;
  let fixture: ComponentFixture<SalesPieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SalesPieComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalesPieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
