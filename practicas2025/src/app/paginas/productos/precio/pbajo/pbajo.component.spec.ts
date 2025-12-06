import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PbajoComponent } from './pbajo.component';

describe('PbajoComponent', () => {
  let component: PbajoComponent;
  let fixture: ComponentFixture<PbajoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PbajoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PbajoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
