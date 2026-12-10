import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from './services/auth.service';

// Cada tram del fil d'Ariadna
interface Molla {
  etiqueta: string;
  url: string;
}

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class App {
  public appTitle = 'Ars Magna';
  public studentName = 'Martí Úbeda';
  public projectStatus = 'Projecte base llest';
  public currentVersion = '1.0.0-ra1';

  private router = inject(Router);
  private route = inject(ActivatedRoute);
  auth = inject(AuthService);

  // Fil d'Ariadna: es recalcula cada cop que acaba una navegació
  molles = signal<Molla[]>([]);

  constructor() {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => this.molles.set(this.construirMolles()));
  }

  // Tanca la sessió i torna al catàleg (navegació programàtica)
  sortir() {
    this.auth.tancarSessio();
    this.router.navigate(['/cataleg']);
  }

  // Recorre la ruta activa de pare a fill i recull el data.breadcrumb de cada nivell
  private construirMolles(): Molla[] {
    const molles: Molla[] = [{ etiqueta: 'Inici', url: '/' }];
    let url = '';
    let actual = this.route.root;

    while (actual.firstChild) {
      actual = actual.firstChild;
      const segments = actual.snapshot.url.map((segment) => segment.path).join('/');
      if (segments) {
        url += '/' + segments;
      }
      const etiqueta = actual.snapshot.data['breadcrumb'];
      // Evitem repetir la mateixa etiqueta (les rutes filles hereten el data del pare)
      if (etiqueta && molles[molles.length - 1].etiqueta !== etiqueta) {
        molles.push({ etiqueta, url });
      }
    }
    return molles;
  }
}
