import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NuevaIncidencia } from './nueva-incidencia';

describe('NuevaIncidencia', () => {
  let component: NuevaIncidencia;
  let fixture: ComponentFixture<NuevaIncidencia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NuevaIncidencia],
    }).compileComponents();

    fixture = TestBed.createComponent(NuevaIncidencia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
