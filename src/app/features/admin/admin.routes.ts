import { Routes } from '@angular/router';

// Rutes pròpies de la secció d'administració.
// Tota la secció es carrega amb loadChildren des d'app.routes.ts i està protegida per authGuard.
export const ADMIN_ROUTES: Routes = [
  // /admin → /admin/nou
  { path: '', redirectTo: 'nou', pathMatch: 'full' },
  {
    path: 'nou',
    loadComponent: () => import('./admin-page/admin-page.component').then((m) => m.AdminPageComponent),
    data: { breadcrumb: 'Afegir llibre' }
  }
];
