import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PamaderadosComponent } from './pamaderados.component';

describe('PamaderadosComponent', () => {
  let component: PamaderadosComponent;
  let fixture: ComponentFixture<PamaderadosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PamaderadosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PamaderadosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
