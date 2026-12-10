import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { Llibre } from '../../models/llibre.model';
import { TargetaElementComponent } from '../targeta-element/targeta-element.component';

@Component({
  selector: 'app-llista-elements',
  standalone: true,
  imports: [ScrollingModule, TargetaElementComponent],
  templateUrl: './llista-elements.component.html',
  styleUrl: './llista-elements.component.scss',
  // OnPush (ja és el valor per defecte a Angular 22, però el posem explícit):
  // el component només es torna a pintar quan rep una llista nova (canvi de referència)
  // o quan l'usuari hi interactua. Les dades venen d'un signal del servei, que sempre crea arrays nous.
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LlistaElementsComponent {
  // Component presentacional: rep els llibres i avisa del llibre seleccionat
  @Input({ required: true }) llibres: Llibre[] = [];
  @Output() seleccionat = new EventEmitter<Llibre>();

  // Alçada fixa de cada fila en píxels (necessària per al scroll virtual del CDK)
  alcadaFila = 200;

  seleccionarElement(llibre: Llibre) {
    this.seleccionat.emit(llibre);
  }
}
