# Serveis

## API local

- Fitxer de dades: `servidor/elements.json` (col·lecció `elements`, 10 llibres)
- Comanda: `npm run api` (json-server al port 3000)
- URL base: `http://localhost:3000` (definida a `src/app/config/api.config.ts` com a `API_URL`)
- Endpoint utilitzat: `http://localhost:3000/elements`

## LlibreService (`src/app/services/llibre.service.ts`)

Servei que encapsula tota la comunicació amb l'API. Els components no construeixen URLs ni fan peticions HTTP.

| Mètode | Què fa |
| --- | --- |
| `carregarTot()` | Emet criteris buits al flux de cerca (carrega tots els llibres). |
| `cercar(criteris)` | Emet uns criteris nous (`text` i `categoria`) al flux de cerca. |
| `reintentar()` | Torna a emetre els darrers criteris (botó **Reintentar**). |
| `crearLlibre(nou)` | Fa `POST /elements`, adapta la resposta i refresca el llistat. |
| `comptarResultats(text)` | Retorna quants llibres coincideixen amb un text (l'usa el validador asíncron). |
| `estat` | Signal de només lectura amb `{ estat, llibres, error }`. |

### Estats

`estat().estat` pot ser `'inicial'`, `'carregant'`, `'exit'` o `'error'`. El component `LlistaElementsComponent` mostra:

- `carregant` → missatge "Carregant llibres..." amb `role="status"`.
- `error` → banner d'error amb `role="alert"` i botó **Reintentar**.
- `exit` → comptador i llistat de targetes (o missatge de llista buida).

### Flux amb switchMap

El `switchMap` és al **constructor** de `LlibreService`, sobre el `Subject` `criteris$`:

```
cercar() / carregarTot() / reintentar()
  → criteris$ (Subject)
  → tap (desa els criteris i posa l'estat a 'carregant')
  → switchMap → GET /elements (?categoria=...) → adaptador → filtre per text
  → catchError (dins del switchMap)
  → estatSignal → vista
```

- `switchMap` cancel·la la petició anterior si arriba una cerca nova abans que acabi.
- `catchError` és dins del `switchMap` perquè un error no tanqui el flux i es pugui reintentar.
- La categoria es filtra a l'API amb `HttpParams` (`?categoria=`) i el text es filtra al servei després d'adaptar les dades.

### Errors

`gestionarError()` tradueix l'error HTTP a un missatge per a l'usuari (status 0 = API apagada, 404, 500, altres).

## HistorialCerquesService (`src/app/services/historial-cerques.service.ts`)

Desa les darreres 8 cerques vàlides a `localStorage` (clau `ars-magna-historial-cerques`).

- `desar(text, categoria)`: ignora textos de menys de 3 caràcters i evita duplicats consecutius.
- `netejar()`: esborra l'historial.
- `historial`: signal de només lectura amb les cerques.
- La lectura i l'escriptura de `localStorage` estan dins de `try/catch` i les dades llegides es validen.

## HttpClient

A Angular 22 `HttpClient` està disponible per defecte, per això **no** s'ha afegit `provideHttpClient()` a `app.config.ts`.
