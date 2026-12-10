import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

// Deixa passar si hi ha sessió iniciada, si no redirigeix a /login
export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.autenticat()) {
    return true;
  }

  // state.url és la ruta que l'usuari volia obrir (per exemple /admin/nou)
  return router.createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url }
  });
};
