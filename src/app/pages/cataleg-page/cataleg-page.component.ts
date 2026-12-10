import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Llibre } from '../../models/llibre.model';
import { CriterisCerca } from '../../models/cerca.model';
import { LlibreService } from '../../services/llibre.service';
import { BarraCercaComponent } from '../../components/barra-cerca/barra-cerca.component';
import { LlistaElementsComponent } from '../../components/llista-elements/llista-elements.component';

@Component({
  selector: 'app-cataleg-page',
  imports: [BarraCercaComponent, LlistaElementsComponent],
  templateUrl: './cataleg-page.component.html',
  styleUrl: './cataleg-page.component.scss'
})
export class CatalegPageComponent implements OnInit {
  // La pàgina només llegeix l'estat del servei; no fa peticions HTTP directament
  llibreService = inject(LlibreService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  // Criteris inicials 
  criterisInicials: CriterisCerca = {
    text: this.route.snapshot.queryParamMap.get('text') ?? '',
    categoria: this.route.snapshot.queryParamMap.get('categoria') ?? ''
  };

  ngOnInit() {
    // per defecte carrega tots els llibres)
    this.llibreService.cercar(this.criterisInicials);
  }

  filtrarElements(criteris: CriterisCerca) {
    this.llibreService.cercar(criteris);
    this.actualitzarUrl(criteris);
  }

  // Restablir tots els filtres
  restablirFiltres() {
    this.llibreService.carregarTot();
    this.actualitzarUrl({ text: '', categoria: '' });
  }

  reintentar() {
    this.llibreService.reintentar();
  }

  // detall del llibre seleccionat
  veureDetall(llibre: Llibre) {
    this.router.navigate(['/llibres', llibre.id], { queryParams: { tab: 'descripcio' } });
  }

  // Guarda URL sense carregar la pagina
  private actualitzarUrl(criteris: CriterisCerca) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        text: criteris.text || null,
        categoria: criteris.categoria || null
      },
      queryParamsHandling: 'merge'
    });
  }
}
