import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrarMatricula } from './registrar-matricula';

describe('RegistrarMatricula', () => {
  let component: RegistrarMatricula;
  let fixture: ComponentFixture<RegistrarMatricula>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarMatricula],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistrarMatricula);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
