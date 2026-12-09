import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TargetaElementComponent } from './targeta-element.component';

describe('TargetaElementComponent', () => {
  let component: TargetaElementComponent;
  let fixture: ComponentFixture<TargetaElementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TargetaElementComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TargetaElementComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('element', {
      id: '1', titol: 'Llibre de prova', descripcio: 'Descripció', categoria: 'Novel·la',
      dataPublicacio: '2026-01-01', estatLectura: 'Pendent', puntuacio: 7, destacat: false
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
