import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { BarraCercaComponent } from './barra-cerca.component';

describe('BarraCercaComponent', () => {
  let component: BarraCercaComponent;
  let fixture: ComponentFixture<BarraCercaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BarraCercaComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(BarraCercaComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
