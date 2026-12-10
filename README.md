# Ars Magna

## Autor/a

- **Nom i cognoms:** Martí Úbeda

## Descripció

Ars Magna és una aplicació dedicada als llibres i a la difusió de la cultura del llibre. Pren com a inspiració l'aplicació GoodReads pel que a les funcions bàsiques de xarxa social, però se'n distancia en la major mesura possible.

El nóm de l'aplicació és Ars Magna en honor i referència al pare il·lustre de la literatura catalana i de la filosofia de la computació. Ramon Llull no només fou un dels primers en utilitzar la llengua catalana com a vehicle del saber i de la ciència sinó que també fou un dels pares del pensament computacional.

## Versions utilitzades

- **Node.js:** v24.20.0
- **npm:** 11.19.0
- **Angular CLI:** 22.2.2
- **Angular:** 22.2
- **Git:** 2.53.0

## Com crear i executar el projecte

ng new ioc-angular-ars-magna-marti-ubeda --routing=true --style=scss --ssr=false --standalone=true --file-name-style-guide=2016 --skip-git=true --package-manager=npm

## Estat de l'EAC1

Projecte base llest

## EAC3 - Serveis, API i formularis (branca `ra3-serveis`)

- **Branca:** `ra3-serveis`
- **TypeScript:** 6.0.x · **RxJS:** 7.8 · **json-server:** 1.0.0-beta.15 (dependència de desenvolupament)

### Comandes

```
npm install      # instal·lar dependències
npm run api      # arrencar l'API local (json-server, port 3000)
ng serve         # arrencar Angular (http://localhost:4200) — també: npm start
npm test         # executar els tests
npm run build    # compilar el projecte
```

### API local

- Fitxer de dades: `servidor/elements.json`
- URL base: `http://localhost:3000` (constant `API_URL` a `src/app/config/api.config.ts`)
- Endpoint: `http://localhost:3000/elements`

### Serveis, models, adaptadors i formularis

- Serveis: `LlibreService` (GET, POST, estats, reintent i `switchMap`) i `HistorialCerquesService` (localStorage)
- Models: `LlibreApi`, `Llibre`, i `CriterisCerca` / `CercaDesada` / `EstatLlibres` / `NouLlibre`
- Adaptador: `src/app/adaptadors/llibre.adapter.ts`
- Validador asíncron: `src/app/validadors/text-amb-resultats.validator.ts`
- Formularis reactius: cerca (`barra-cerca`) i alta de llibre (`formulari-nou-llibre`)

Documentació tècnica: [docs/serveis.md](docs/serveis.md), [docs/models.md](docs/models.md) i [docs/formularis.md](docs/formularis.md).

## EAC4 - Navegació, arquitectura i optimització (branca `ra4-navegacio`)

### Mapa de rutes

| Ruta                                     | Component o secció                    | Tipus                         | Protecció   |
| ---------------------------------------- | ------------------------------------- | ----------------------------- | ----------- |
| `/`                                      | redirecció a `/cataleg`               | redirecció                    | pública     |
| `/cataleg?text=&categoria=`              | `CatalegPageComponent`                | `loadComponent`               | pública     |
| `/llibres/:id?tab=descripcio\|valoracio` | `DetallPageComponent`                 | `loadComponent` amb paràmetre | pública     |
| `/login?returnUrl=`                      | `LoginPageComponent`                  | `loadComponent`               | pública     |
| `/estadistiques`                         | `EstadistiquesPageComponent`          | `loadComponent`               | pública     |
| `/admin/nou`                             | `ADMIN_ROUTES` → `AdminPageComponent` | `loadChildren` (secció lazy)  | `authGuard` |
| `**`                                     | redirecció a `/cataleg`               | comodí                        | pública     |

### Ruta protegida

- Ruta: `/admin/nou` (enllaç **Afegir llibre**).
- Credencials test: usuari **`llull`**, contrasenya **`arsmagna`**.
- Servei: `src/app/services/auth.service.ts` · Guard: `src/app/guards/auth.guard.ts`
