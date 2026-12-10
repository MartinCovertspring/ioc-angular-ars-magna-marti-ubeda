import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Llibre } from '../../models/llibre.model';

// Fila de la taula de llibres per categoria
interface TotalCategoria {
  categoria: string;
  total: number;
}

@Component({
  selector: 'app-estadistiques-llibres',
  imports: [DecimalPipe],
  templateUrl: './estadistiques-llibres.component.html',
  styleUrl: './estadistiques-llibres.component.scss',
  // OnPush explícit: només es recalcula quan rep una llista nova de llibres
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EstadistiquesLlibresComponent {
  @Input({ required: true }) llibres: Llibre[] = [];

  get puntuacioMitjana(): number {
    if (this.llibres.length === 0) {
      return 0;
    }
    let suma = 0;
    for (const llibre of this.llibres) {
      suma += llibre.puntuacio;
    }
    return suma / this.llibres.length;
  }

  get totalDestacats(): number {
    return this.llibres.filter((llibre) => llibre.destacat).length;
  }

  get perCategoria(): TotalCategoria[] {
    const resultat: TotalCategoria[] = [];
    for (const llibre of this.llibres) {
      const fila = resultat.find((f) => f.categoria === llibre.categoria);
      if (fila) {
        fila.total++;
      } else {
        resultat.push({ categoria: llibre.categoria, total: 1 });
      }
    }
    return resultat;
  }
}
