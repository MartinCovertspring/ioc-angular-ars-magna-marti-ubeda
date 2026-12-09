import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { LlistaElementsComponent } from './llista-elements.component';

describe('LlistaElementsComponent', () => {
  let component: LlistaElementsComponent;
  let fixture: ComponentFixture<LlistaElementsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LlistaElementsComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(LlistaElementsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
