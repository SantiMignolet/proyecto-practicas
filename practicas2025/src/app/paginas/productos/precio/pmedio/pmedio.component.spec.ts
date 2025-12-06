import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PmedioComponent } from './pmedio.component';

describe('PmedioComponent', () => {
  let component: PmedioComponent;
  let fixture: ComponentFixture<PmedioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PmedioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PmedioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
