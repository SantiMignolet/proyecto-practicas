import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PorientalesComponent } from './porientales.component';

describe('PorientalesComponent', () => {
  let component: PorientalesComponent;
  let fixture: ComponentFixture<PorientalesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PorientalesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PorientalesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
