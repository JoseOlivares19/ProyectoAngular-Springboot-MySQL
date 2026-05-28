import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IncidenciasDashboard } from './incidencias-dashboard';

describe('IncidenciasDashboard', () => {
  let component: IncidenciasDashboard;
  let fixture: ComponentFixture<IncidenciasDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IncidenciasDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(IncidenciasDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
