import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenhombreComponent } from './genhombre.component';

describe('GenhombreComponent', () => {
  let component: GenhombreComponent;
  let fixture: ComponentFixture<GenhombreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenhombreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GenhombreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
