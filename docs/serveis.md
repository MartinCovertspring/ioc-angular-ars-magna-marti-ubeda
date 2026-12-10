# Serveis

## API

`npm run api` arrenca json-server amb `servidor/elements.json` a `http://localhost:3000/elements`.

## LlibreService

- `carregarTot()`: carrega tots els llibres
- `cercar(criteris)`: cerca per text i categoria
- `reintentar()`: torna a fer l'última cerca
- `crearLlibre(nou)`: fa un POST
- `obtenirPerId(id)`: un llibre per id (per al detall)
- `estat`: signal amb l'estat (`carregant`, `exit`, `error`) i els llibres

Fa servir `switchMap` per cancel·lar la cerca anterior i `catchError` per mostrar errors.

## HistorialCerquesService

Guarda les últimes 8 cerques a `localStorage`.

## AuthService

Login simulat. Guarda l'usuari en un signal i a `localStorage`.
