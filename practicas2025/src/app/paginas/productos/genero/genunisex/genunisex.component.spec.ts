import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenunisexComponent } from './genunisex.component';

describe('GenunisexComponent', () => {
  let component: GenunisexComponent;
  let fixture: ComponentFixture<GenunisexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenunisexComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GenunisexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
