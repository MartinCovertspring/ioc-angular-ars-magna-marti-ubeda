import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

// Mapa de rutes de l'aplicació.
// Totes les pàgines es carreguen amb loadComponent (cada una és un chunk separat)
// i la secció d'administració es carrega amb loadChildren.
// La propietat data.breadcrumb s'utilitza per construir el fil d'Ariadna.
export const routes: Routes = [
  // Ruta inicial: redirigeix al catàleg
  { path: '', redirectTo: 'cataleg', pathMatch: 'full' },

  // Catàleg amb cerca conservada a la URL (?text=&categoria=)
  {
    path: 'cataleg',
    loadComponent: () => import('./pages/cataleg-page/cataleg-page.component').then((m) => m.CatalegPageComponent),
    data: { breadcrumb: 'Catàleg' }
  },

  // Detall d'un llibre amb paràmetre :id i pestanyes (?tab=descripcio|valoracio)
  {
    path: 'llibres/:id',
    loadComponent: () => import('./pages/detall-page/detall-page.component').then((m) => m.DetallPageComponent),
    data: { breadcrumb: 'Detall del llibre' }
  },

  // Inici de sessió (rep ?returnUrl=)
  {
    path: 'login',
    loadComponent: () => import('./pages/login-page/login-page.component').then((m) => m.LoginPageComponent),
    data: { breadcrumb: 'Inici de sessió' }
  },

  // Estadístiques del catàleg (amb @defer)
  {
    path: 'estadistiques',
    loadComponent: () => import('./pages/estadistiques-page/estadistiques-page.component').then((m) => m.EstadistiquesPageComponent),
    data: { breadcrumb: 'Estadístiques' }
  },

  // Secció d'administració: protegida amb authGuard i carregada amb lazy loading
  {
    path: 'admin',
    canActivate: [authGuard],
    loadChildren: () => import('./features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
    data: { breadcrumb: 'Administració' }
  },

  // Ruta comodí: qualsevol URL desconeguda torna al catàleg (sempre l'última)
  { path: '**', redirectTo: 'cataleg' }
];
