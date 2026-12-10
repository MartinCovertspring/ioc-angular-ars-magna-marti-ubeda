import { Injectable, computed, signal } from '@angular/core';
import { Usuari } from '../models/usuari.model';

const USUARI = 'llull';
const CONTRASENYA = 'arsmagna';
const CLAU_STORAGE = 'ars-magna-usuari';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Estat de l'usuari en un signal. Valor inicial: la sessió desada a localStorage (si n'hi ha)
  private usuariSignal = signal<Usuari | null>(this.llegirSessio());

  // Usuari actual (null si no hi ha sessió), de només lectura
  readonly usuari = this.usuariSignal.asReadonly();

  // true sessió iniciada
  readonly autenticat = computed(() => this.usuariSignal() !== null);

  // Comprova les credencials simulades. Retorna true si són correctes
  iniciarSessio(nom: string, contrasenya: string): boolean {
    if (nom.trim().toLowerCase() !== USUARI || contrasenya !== CONTRASENYA) {
      return false;
    }
    const usuari: Usuari = { nom: USUARI };
    this.usuariSignal.set(usuari);
    this.desarSessio(usuari);
    return true;
  }

  tancarSessio(): void {
    this.usuariSignal.set(null);
    this.desarSessio(null);
  }

  private llegirSessio(): Usuari | null {
    try {
      const dades = localStorage.getItem(CLAU_STORAGE);
      return dades ? (JSON.parse(dades) as Usuari) : null;
    } catch {
      return null;
    }
  }

  private desarSessio(usuari: Usuari | null): void {
    try {
      if (usuari) {
        localStorage.setItem(CLAU_STORAGE, JSON.stringify(usuari));
      } else {
        localStorage.removeItem(CLAU_STORAGE);
      }
    } catch {
      // Si no es pot desar, la sessió només dura mentre la pàgina està oberta
    }
  }
}
