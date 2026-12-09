import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Llibre } from '../../models/llibre.model';
import { CriterisCerca } from '../../models/cerca.model';
import { LlibreService } from '../../services/llibre.service';
import { BarraCercaComponent } from '../barra-cerca/barra-cerca.component';
import { TargetaElementComponent } from '../targeta-element/targeta-element.component';
import { FormulariNouLlibreComponent } from '../formulari-nou-llibre/formulari-nou-llibre.component';

@Component({
  selector: 'app-llista-elements',
  standalone: true,
  imports: [CommonModule, BarraCercaComponent, TargetaElementComponent, FormulariNouLlibreComponent],
  templateUrl: './llista-elements.component.html',
  styleUrl: './llista-elements.component.scss'
})
export class LlistaElementsComponent implements OnInit {
  // El component només llegeix l'estat del servei; no fa peticions HTTP directament
  llibreService = inject(LlibreService);
  elementSeleccionat?: Llibre;

  ngOnInit() {
    this.llibreService.carregarTot();
  }

  filtrarElements(criteris: CriterisCerca) {
    this.llibreService.cercar(criteris);
  }

  // Restablir tots els filtres
  restablirFiltres() {
    this.llibreService.carregarTot();
  }

  reintentar() {
    this.llibreService.reintentar();
  }

  seleccionarElement(element: Llibre) {
    this.elementSeleccionat = element;
  }
}
