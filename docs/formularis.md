# Formularis

Tots dos formularis són reactius (`ReactiveFormsModule`, `FormGroup` i `FormControl` amb `nonNullable`).

## Formulari de cerca (`src/app/components/barra-cerca/`)

| Control | Validacions | Missatge d'error |
| --- | --- | --- |
| `text` | `Validators.minLength(3)` (síncrona) | "Cal introduir un mínim de 3 caràcters." |
| `text` | `textAmbResultatsValidator` (asíncrona) | "Cap llibre coincideix amb aquest text." |
| `categoria` | — (opcional, `''` = totes) | — |

- **Validació asíncrona:** `src/app/validadors/text-amb-resultats.validator.ts`. Consulta l'API amb `LlibreService.comptarResultats()` i retorna `{ senseResultats: true }` si no hi ha cap llibre.
- **Debounce:** el validador espera `timer(400)` abans de consultar l'API. Si l'usuari continua escrivint, el `FormControl` cancel·la la validació anterior i la petició no es fa.
- Mentre valida, el control queda `pending` i es mostra "Comprovant si hi ha resultats...".
- **Missatges:** només es mostren si el camp és invàlid i s'ha tocat o modificat (`dirty || touched`).
- **Enviament:** el botó "Aplicar Filtres" (o Retorn) emet `CriterisCerca` amb `@Output() filtrarEvent`; `LlistaElementsComponent` crida `LlibreService.cercar()`.
- **Neteja:** "Netejar cerca" fa `reset()` del formulari i emet `restablirEvent` (es recarrega tot el llistat).

### Historial de cerques

- Cada cerca vàlida enviada es desa amb `HistorialCerquesService.desar()` a `localStorage`.
- No es desen duplicats consecutius (mateix text i categoria).
- L'historial es mostra sota el formulari; en clicar una cerca, s'omple el formulari i es torna a llançar.
- "Esborrar historial" buida la llista.
- Els accessos a `localStorage` estan protegits amb `try/catch`.

## Formulari de llibre nou (`src/app/components/formulari-nou-llibre/`)

Crea un llibre amb `LlibreService.crearLlibre()` (POST a l'API).

| Control | Validacions |
| --- | --- |
| `titol` | `required`, `minLength(2)` |
| `descripcio` | — |
| `categoria` | `required` |
| `puntuacio` | `required`, `min(0)`, `max(10)` |
| `destacat` | — |

Quan el POST acaba bé es mostra un missatge amb `role="status"`; si falla, un missatge amb `role="alert"`.

## Accessibilitat

- Cada camp té un `<label for>` associat al seu `id`.
- Missatges d'estat amb `role="status"` / `aria-live="polite"` i errors amb `role="alert"`.
- Focus visible global definit a `src/styles.scss`.
