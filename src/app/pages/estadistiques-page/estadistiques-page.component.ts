import { Component, OnInit, inject } from '@angular/core';
import { LlibreService } from '../../services/llibre.service';
import { EstadistiquesLlibresComponent } from '../../components/estadistiques-llibres/estadistiques-llibres.component';

@Component({
  selector: 'app-estadistiques-page',
  imports: [EstadistiquesLlibresComponent],
  templateUrl: './estadistiques-page.component.html',
  styleUrl: './estadistiques-page.component.scss'
})
export class EstadistiquesPageComponent implements OnInit {
  llibreService = inject(LlibreService);

  ngOnInit() {
    // Les estadístiques es calculen sobre tot el catàleg
    this.llibreService.carregarTot();
  }
}
