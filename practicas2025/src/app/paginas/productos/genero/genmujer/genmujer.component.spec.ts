import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenmujerComponent } from './genmujer.component';

describe('GenmujerComponent', () => {
  let component: GenmujerComponent;
  let fixture: ComponentFixture<GenmujerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenmujerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GenmujerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
