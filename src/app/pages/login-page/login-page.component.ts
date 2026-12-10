import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent {
  private auth = inject(AuthService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  error = signal('');

  formulari = new FormGroup({
    nom: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    contrasenya: new FormControl('', { nonNullable: true, validators: [Validators.required] })
  });

  // Ruta a la qual tornar després d'entrar (la llegim de ?returnUrl=). Per defecte, el catàleg
  get returnUrl(): string {
    return this.route.snapshot.queryParamMap.get('returnUrl') ?? '/cataleg';
  }

  entrar() {
    if (this.formulari.invalid) {
      this.formulari.markAllAsTouched();
      return;
    }

    const { nom, contrasenya } = this.formulari.getRawValue();
    if (!this.auth.iniciarSessio(nom, contrasenya)) {
      this.error.set("Usuari o contrasenya incorrectes.");
      return;
    }

    this.error.set('');
    // Navegació programàtica: tornem a la ruta que s'havia demanat
    this.router.navigateByUrl(this.returnUrl);
  }
}
