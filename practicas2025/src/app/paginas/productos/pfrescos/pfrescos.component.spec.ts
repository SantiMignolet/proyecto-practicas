import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PfrescosComponent } from './pfrescos.component';

describe('PfrescosComponent', () => {
  let component: PfrescosComponent;
  let fixture: ComponentFixture<PfrescosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PfrescosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PfrescosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
