import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PfrutalesComponent } from './pfrutales.component';

describe('PfrutalesComponent', () => {
  let component: PfrutalesComponent;
  let fixture: ComponentFixture<PfrutalesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PfrutalesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PfrutalesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
