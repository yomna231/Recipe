import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FixedMealsComponent } from './fixed-meals.component';

describe('FixedMealsComponent', () => {
  let component: FixedMealsComponent;
  let fixture: ComponentFixture<FixedMealsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FixedMealsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FixedMealsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
