import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Llibre } from '../../models/llibre.model';
import { EtiquetaCategoriaComponent } from '../etiqueta-categoria/etiqueta-categoria.component';

@Component({
  selector: 'app-targeta-element',
  standalone: true,
  imports: [CommonModule, EtiquetaCategoriaComponent],
  templateUrl: './targeta-element.component.html',
  styleUrl: './targeta-element.component.scss',
  // OnPush explícit: la targeta només es repinta si rep un llibre nou o si l'usuari clica el botó
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TargetaElementComponent {
  @Input() element!: Llibre;
  @Output() seleccionat = new EventEmitter<Llibre>();

  onSelect() {
    this.seleccionat.emit(this.element);
  }
}