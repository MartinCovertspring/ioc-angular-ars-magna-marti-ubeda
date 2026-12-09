import { Injectable, signal } from '@angular/core';
import { CercaDesada } from '../models/cerca.model';

@Injectable({
  providedIn: 'root'
})
export class HistorialCerquesService {
  private clauStorage = 'ars-magna-historial-cerques';
  private maxCerques = 8;

  private historialSignal = signal<CercaDesada[]>(this.llegir());
  readonly historial = this.historialSignal.asReadonly();

  // Desa una cerca vàlida evitant duplicats consecutius
  desar(text: string, categoria: string): void {
    const textNet = text.trim();
    if (textNet.length < 3) {
      return;
    }

    const anterior = this.historialSignal()[0];
    if (anterior && anterior.text === textNet && anterior.categoria === categoria) {
      return;
    }

    const novaCerca: CercaDesada = {
      text: textNet,
      categoria,
      data: new Date().toISOString()
    };

    this.historialSignal.update((historial) => [novaCerca, ...historial].slice(0, this.maxCerques));
    this.escriure();
  }

  netejar(): void {
    this.historialSignal.set([]);
    this.escriure();
  }

  private llegir(): CercaDesada[] {
    try {
      const dades = localStorage.getItem(this.clauStorage);
      const historial: unknown = dades ? JSON.parse(dades) : [];

      if (!Array.isArray(historial)) {
        return [];
      }

      // Només acceptem entrades amb el format correcte
      return historial.filter((cerca): cerca is CercaDesada =>
        typeof cerca?.text === 'string' &&
        typeof cerca?.categoria === 'string' &&
        typeof cerca?.data === 'string'
      );
    } catch {
      // localStorage bloquejat o JSON corrupte: comencem amb l'historial buit
      return [];
    }
  }

  private escriure(): void {
    try {
      localStorage.setItem(this.clauStorage, JSON.stringify(this.historialSignal()));
    } catch {
      // Si no es pot desar (mode privat, quota plena...), l'aplicació continua funcionant
      console.warn("No s'ha pogut desar l'historial de cerques a localStorage.");
    }
  }
}
