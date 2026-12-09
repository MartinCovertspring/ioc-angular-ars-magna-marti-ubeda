import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LlibreService } from '../../services/llibre.service';

@Component({
  selector: 'app-formulari-nou-llibre',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './formulari-nou-llibre.component.html',
  styleUrl: './formulari-nou-llibre.component.scss'
})
export class FormulariNouLlibreComponent {
  private llibreService = inject(LlibreService);

  categories: string[] = ['Novel·la', 'Ciència-ficció', 'Clàssic', 'Psicològica', 'Romàntica', 'Fantasia'];

  // Missatges de resultat del POST (signals perquè la resposta HTTP arriba fora d'un esdeveniment)
  missatgeExit = signal('');
  missatgeError = signal('');
  enviant = signal(false);

  formulari = new FormGroup({
    titol: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
    descripcio: new FormControl('', { nonNullable: true }),
    categoria: new FormControl('Novel·la', { nonNullable: true, validators: [Validators.required] }),
    puntuacio: new FormControl(5, { nonNullable: true, validators: [Validators.required, Validators.min(0), Validators.max(10)] }),
    destacat: new FormControl(false, { nonNullable: true })
  });

  crear() {
    if (this.formulari.invalid) {
      this.formulari.markAllAsTouched();
      return;
    }

    this.enviant.set(true);
    this.missatgeExit.set('');
    this.missatgeError.set('');

    this.llibreService.crearLlibre(this.formulari.getRawValue()).subscribe({
      next: (llibre) => {
        this.missatgeExit.set(`S'ha creat el llibre "${llibre.titol}" (id ${llibre.id}).`);
        this.formulari.reset();
        this.enviant.set(false);
      },
      error: () => {
        this.missatgeError.set("No s'ha pogut crear el llibre. Comprova que l'API està en marxa.");
        this.enviant.set(false);
      }
    });
  }
}
