import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, of, switchMap } from 'rxjs';
import { Llibre } from '../../models/llibre.model';
import { LlibreService } from '../../services/llibre.service';
import { EtiquetaCategoriaComponent } from '../../components/etiqueta-categoria/etiqueta-categoria.component';

// Pestanyes del detall, controlades amb ?tab=
type Pestanya = 'descripcio' | 'valoracio';

@Component({
  selector: 'app-detall-page',
  imports: [RouterLink, EtiquetaCategoriaComponent],
  templateUrl: './detall-page.component.html',
  styleUrl: './detall-page.component.scss'
})
export class DetallPageComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private llibreService = inject(LlibreService);

  llibre = signal<Llibre | undefined>(undefined);
  carregant = signal(true);
  error = signal('');
  pestanya = signal<Pestanya>('descripcio');

  constructor() {
    // 1) Paràmetre de ruta :id → demanem el llibre a l'API.
    //    Fem servir l'observable paramMap (i no el snapshot) perquè si canvia l'id
    //    sense sortir de la pàgina, el detall s'actualitzi.
    this.route.paramMap.pipe(
      switchMap((params) => {
        this.carregant.set(true);
        const id = params.get('id') ?? '';
        // Si l'API respon amb error (per exemple 404), retornem undefined.
        // El catchError és dins del switchMap perquè el flux no es tanqui.
        return this.llibreService.obtenirPerId(id).pipe(
          catchError(() => of(undefined))
        );
      }),
      takeUntilDestroyed()
    ).subscribe((llibre) => {
      this.llibre.set(llibre);
      this.error.set(llibre ? '' : "No s'ha trobat cap llibre amb aquest identificador.");
      this.carregant.set(false);
    });

    // 2) queryParam ?tab= → pestanya activa (per defecte, descripció)
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      this.pestanya.set(params.get('tab') === 'valoracio' ? 'valoracio' : 'descripcio');
    });
  }

  // Navegació programàtica: canvia només ?tab= i manté l'id
  canviarPestanya(tab: Pestanya) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      queryParamsHandling: 'merge'
    });
  }

  // Navegació programàtica: torna al catàleg
  tornarAlCataleg() {
    this.router.navigate(['/cataleg']);
  }
}
