import { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { Observable, catchError, map, of, switchMap, timer } from 'rxjs';
import { LlibreService } from '../services/llibre.service';

// Validador asíncron: comprova a l'API que el text de cerca té algun resultat.
// Error retornat: { senseResultats: true }
export function textAmbResultatsValidator(llibreService: LlibreService): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    const text = (control.value ?? '').toString().trim();

    // Textos buits o curts no es consulten (ja els controla la validació síncrona)
    if (text.length < 3) {
      return of(null);
    }

    // timer(400) fa de debounce: si l'usuari torna a escriure abans de 400 ms,
    // el FormControl cancel·la aquesta validació i la petició no s'arriba a fer
    return timer(400).pipe(
      switchMap(() => llibreService.comptarResultats(text)),
      map((total) => (total > 0 ? null : { senseResultats: true })),
      catchError(() => of(null)) // si l'API falla, no bloquegem el formulari
    );
  };
}
