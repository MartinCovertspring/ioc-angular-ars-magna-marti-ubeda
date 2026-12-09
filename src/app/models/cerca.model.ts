import { Llibre } from './llibre.model';

// Criteris que el formulari de cerca envia al servei
export interface CriterisCerca {
  text: string;
  categoria: string; // '' = totes les categories
}

// Cerca desada a l'historial (localStorage)
export interface CercaDesada {
  text: string;
  categoria: string;
  data: string;
}

// Estat del llistat que exposa el servei a la interfície
export interface EstatLlibres {
  estat: 'inicial' | 'carregant' | 'exit' | 'error';
  llibres: Llibre[];
  error?: string;
}

// Dades que l'usuari omple per crear un llibre nou (POST)
export interface NouLlibre {
  titol: string;
  descripcio: string;
  categoria: string;
  puntuacio: number;
  destacat: boolean;
}
