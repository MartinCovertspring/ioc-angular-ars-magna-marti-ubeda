import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, Subject, catchError, map, of, switchMap, tap } from 'rxjs';

import { API_URL } from '../config/api.config';
import { LlibreApi } from '../models/llibres-api.model';
import { Llibre } from '../models/llibre.model';
import { CriterisCerca, EstatLlibres, NouLlibre } from '../models/cerca.model';
import { adaptLlibreFromApi, adaptLlibresFromApi, prepararLlibreApi } from '../adaptadors/llibre.adapter';

@Injectable({
  providedIn: 'root'
})
export class LlibreService {
  private http = inject(HttpClient);
  private url = `${API_URL}/elements`;

  // Flux de criteris de cerca: cada cerca nova s'emet aquí
  private criteris$ = new Subject<CriterisCerca>();
  private criterisInicials: CriterisCerca = { text: '', categoria: '' };
  private darrersCriteris: CriterisCerca = this.criterisInicials;

  // Estat del llistat (càrrega, èxit o error) exposat com a signal de només lectura
  private estatSignal = signal<EstatLlibres>({ estat: 'inicial', llibres: [] });
  readonly estat = this.estatSignal.asReadonly();

  constructor() {
    this.criteris$.pipe(
      tap((criteris) => {
        this.darrersCriteris = criteris;
        this.estatSignal.set({ estat: 'carregant', llibres: [] });
      }),
      // switchMap: si arriba una cerca nova, cancel·la la petició anterior
      switchMap((criteris) => this.obtenirLlibres(criteris).pipe(
        map((llibres): EstatLlibres => ({ estat: 'exit', llibres })),
        // catchError dins del switchMap perquè un error no tanqui el flux
        catchError((error: HttpErrorResponse) => of<EstatLlibres>({
          estat: 'error',
          llibres: [],
          error: this.gestionarError(error)
        }))
      ))
    ).subscribe((estat) => this.estatSignal.set(estat));
  }

  // Carrega tots els llibres (sense filtres)
  carregarTot(): void {
    this.cercar(this.criterisInicials);
  }

  // Emet uns criteris nous al flux de cerca
  cercar(criteris: CriterisCerca): void {
    this.criteris$.next({
      text: criteris.text.trim(),
      categoria: criteris.categoria
    });
  }

  // Repeteix l'última consulta (botó "Reintentar")
  reintentar(): void {
    this.criteris$.next(this.darrersCriteris);
  }

  // Un sol llibre pel seu identificador (GET /elements/:id). L'utilitza la pàgina de detall
  obtenirPerId(id: string): Observable<Llibre> {
    return this.http.get<LlibreApi>(`${this.url}/${id}`).pipe(
      map(adaptLlibreFromApi)
    );
  }

  // Crea un llibre nou amb POST i refresca el llistat
  crearLlibre(nou: NouLlibre): Observable<Llibre> {
    return this.http.post<LlibreApi>(this.url, prepararLlibreApi(nou)).pipe(
      map(adaptLlibreFromApi),
      tap(() => this.reintentar())
    );
  }

  // Nombre de resultats d'un terme (l'utilitza el validador asíncron)
  comptarResultats(text: string): Observable<number> {
    return this.obtenirLlibres({ text, categoria: '' }).pipe(
      map((llibres) => llibres.length)
    );
  }

  // GET a l'API + adaptador + filtre de text
  private obtenirLlibres(criteris: CriterisCerca): Observable<Llibre[]> {
    let params = new HttpParams();
    if (criteris.categoria) {
      params = params.set('categoria', criteris.categoria);
    }

    return this.http.get<LlibreApi[]>(this.url, { params }).pipe(
      map(adaptLlibresFromApi),
      map((llibres) => this.filtrarPerText(llibres, criteris.text))
    );
  }

  private filtrarPerText(llibres: Llibre[], text: string): Llibre[] {
    const textBusca = text.trim().toLowerCase();
    if (textBusca.length < 3) {
      return llibres;
    }
    return llibres.filter((llibre) =>
      llibre.titol.toLowerCase().includes(textBusca) ||
      llibre.descripcio.toLowerCase().includes(textBusca)
    );
  }

  private gestionarError(error: HttpErrorResponse): string {
    switch (error.status) {
      case 0:
        return "No es pot connectar amb l'API. Comprova que npm run api està en marxa.";
      case 404:
        return "No s'ha trobat el recurs. Revisa la URL de l'API.";
      case 500:
        return 'Error intern del servidor.';
      default:
        return `Error inesperat (${error.status}): ${error.message}`;
    }
  }
}
