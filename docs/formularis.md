# Formularis

Tots són formularis reactius (`FormGroup` i `FormControl`).

## Cerca (`barra-cerca`)

- `text`: mínim 3 caràcters, i un validador asíncron que mira a l'API si hi ha resultats (espera 400 ms abans de consultar).
- `categoria`: opcional.
- "Aplicar Filtres" envia la cerca i "Netejar cerca" la buida.
- Les cerques es guarden a l'historial (`localStorage`). Si cliques una cerca de l'historial, es torna a fer.

## Llibre nou (`formulari-nou-llibre`)

Fa un POST a l'API. Ara és a `/admin/nou` (cal iniciar sessió).

- `titol`: obligatori, mínim 2 caràcters
- `categoria`: obligatòria
- `puntuacio`: obligatòria, de 0 a 10
- `descripcio` i `destacat`: opcionals

## Login (`login-page`)

Usuari i contrasenya obligatoris. Si són incorrectes surt un missatge d'error.

Els errors només surten quan has tocat el camp, i tots els camps tenen `label`.
