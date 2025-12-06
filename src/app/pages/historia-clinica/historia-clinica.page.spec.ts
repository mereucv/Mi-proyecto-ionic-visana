import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HistoriaClinicaPage } from './historia-clinica.page';

describe('HistoriaClinicaPage', () => {
  let component: HistoriaClinicaPage;
  let fixture: ComponentFixture<HistoriaClinicaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(HistoriaClinicaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
