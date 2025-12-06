import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaltoComponent } from './palto.component';

describe('PaltoComponent', () => {
  let component: PaltoComponent;
  let fixture: ComponentFixture<PaltoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaltoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaltoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
