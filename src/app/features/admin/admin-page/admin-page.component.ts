import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { FormulariNouLlibreComponent } from '../../../components/formulari-nou-llibre/formulari-nou-llibre.component';

@Component({
  selector: 'app-admin-page',
  imports: [FormulariNouLlibreComponent],
  templateUrl: './admin-page.component.html',
  styleUrl: './admin-page.component.scss'
})
export class AdminPageComponent {
  private router = inject(Router);
  auth = inject(AuthService);

  // després de crear un llibre torna al catàleg
  anarAlCataleg() {
    this.router.navigate(['/cataleg']);
  }
}
