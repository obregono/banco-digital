import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistroBanco } from './registro-banco';

describe('RegistroBanco', () => {
  let component: RegistroBanco;
  let fixture: ComponentFixture<RegistroBanco>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroBanco],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistroBanco);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
