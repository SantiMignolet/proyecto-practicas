import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PfloralesComponent } from './pflorales.component';

describe('PfloralesComponent', () => {
  let component: PfloralesComponent;
  let fixture: ComponentFixture<PfloralesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PfloralesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PfloralesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
