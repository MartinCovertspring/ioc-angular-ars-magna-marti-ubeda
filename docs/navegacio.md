# Navegació

## Rutes

| Ruta | Component | Notes |
| --- | --- | --- |
| `/` | - | redirigeix a `/cataleg` |
| `/cataleg` | CatalegPageComponent | cerca a la URL (`?text=&categoria=`) |
| `/llibres/:id` | DetallPageComponent | pestanyes amb `?tab=descripcio` o `?tab=valoracio` |
| `/login` | LoginPageComponent | rep `?returnUrl=` |
| `/estadistiques` | EstadistiquesPageComponent | té un `@defer` |
| `/admin/nou` | AdminPageComponent | lazy (`loadChildren`) i protegida amb `authGuard` |
| `**` | - | redirigeix a `/cataleg` |

## Login

Usuari `llull` i contrasenya `arsmagna`. El servei és `auth.service.ts` i el guard `auth.guard.ts`.

## Carpetes

- `pages/`: pàgines amb ruta (cataleg, detall, login, estadistiques)
- `features/admin/`: secció d'administració (lazy)
- `components/`: components reutilitzables
- `services/`, `guards/`, `models/`

## Rendiment

- OnPush a la llista, la targeta i les estadístiques
- Llista virtualitzada amb Angular CDK
- `@defer` a les estadístiques
- Preloading amb `PreloadAllModules`

## Build

`ng build` → mida inicial 308.51 kB (83.83 kB transferits). Surten chunks lazy per a cada pàgina, per a admin i per a les estadístiques.
