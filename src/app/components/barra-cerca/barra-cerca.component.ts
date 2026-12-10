import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CercaDesada, CriterisCerca } from '../../models/cerca.model';
import { LlibreService } from '../../services/llibre.service';
import { HistorialCerquesService } from '../../services/historial-cerques.service';
import { textAmbResultatsValidator } from '../../validadors/text-amb-resultats.validator';

@Component({
  selector: 'app-barra-cerca',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './barra-cerca.component.html',
  styleUrl: './barra-cerca.component.scss'
})
export class BarraCercaComponent {
  private llibreService = inject(LlibreService);
  historial = inject(HistorialCerquesService);

  // Llista d'opcions per al desplegable de categories
  categories: string[] = ['Novel·la', 'Ciència-ficció', 'Clàssic', 'Psicològica', 'Romàntica', 'Fantasia'];

  // Formulari reactiu amb validació síncrona i asíncrona
  formulari = new FormGroup({
    text: new FormControl('', {
      nonNullable: true,
      validators: [Validators.minLength(3)],
      asyncValidators: [textAmbResultatsValidator(this.llibreService)]
    }),
    categoria: new FormControl('', { nonNullable: true })
  });

  // Criteris que venen de la URL (?text=&categoria=): omplen el formulari en obrir la pàgina.
  // emitEvent: false evita que el canvi de valor es tracti com si l'usuari hagués escrit.
  @Input() set valorsInicials(criteris: CriterisCerca | undefined) {
    if (criteris) {
      this.formulari.patchValue(criteris, { emitEvent: false });
    }
  }

  @Output() filtrarEvent = new EventEmitter<CriterisCerca>();
  @Output() restablirEvent = new EventEmitter<void>();

  get text(): FormControl<string> {
    return this.formulari.controls.text;
  }

  // Els errors només es mostren si l'usuari ha tocat o modificat el camp
  get mostrarErrors(): boolean {
    return this.text.invalid && (this.text.dirty || this.text.touched);
  }

  // Mètode per aplicar el filtre combinat
  aplicarFiltres() {
    if (this.formulari.invalid || this.formulari.pending) {
      this.formulari.markAllAsTouched();
      return;
    }
    const criteris = this.formulari.getRawValue();
    this.historial.desar(criteris.text, criteris.categoria);
    this.filtrarEvent.emit(criteris);
  }

  // Mètode per restablir els filtres
  restablirFiltres() {
    this.formulari.reset();
    this.restablirEvent.emit();
  }

  // Recupera una cerca de l'historial i la torna a llançar
  recuperarCerca(cerca: CercaDesada) {
    this.formulari.setValue({ text: cerca.text, categoria: cerca.categoria });
    this.filtrarEvent.emit({ text: cerca.text, categoria: cerca.categoria });
  }
}
