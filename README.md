# Bestiari de Dungeons & Dragons

Aplicació Nuxt 4 per explorar monstres de Dungeons & Dragons, cercar-los pel nom, filtrar-los pel nivell de desafiament i desar-ne els favorits.

Les dades provenen de la [D&D 5e SRD API](https://www.dnd5eapi.co/). L'API no proporciona imatges dels monstres; l'aplicació mostra una etiqueta de tipus com a marcador.

## Requisits i execució

- Node.js 20 o superior
- npm

```bash
npm install
npm run dev
```

Obre l'adreça que mostra Nuxt, normalment `http://localhost:3000`.

Per crear i provar la versió de producció:

```bash
npm run build
npm run preview
```

## Estructura

- `app/pages/`: inici, cerca, favorits i detall dinàmic a `item/[id].vue`.
- `app/components/`: capçalera, barra de cerca i targeta reutilitzable.
- `app/composables/`: lògica reactiva de cerca i càrrega del detall.
- `app/services/communicationManager.js`: peticions Axios a la D&D API.
- `app/stores/favoritesStore.js`: llista global de monstres favorits amb Pinia.
- `app/layouts/default.vue`: capçalera i peu comuns.
- `nuxt.config.js`: mòdul Pinia, CSS i URL base de l'API.

Nuxt crea les rutes automàticament a partir de `app/pages/`. La cerca de l'API utilitza el paràmetre `name`; a Inici es pot filtrar pel `challenge_rating`.

`useSearch()` gestiona el terme, els resultats, la càrrega i els errors. `useItem()` carrega un monstre pel seu identificador mitjançant `useAsyncData()`, que integra la petició amb el renderitzat del servidor i proporciona estats reactius de càrrega i error.

`ItemCard.vue` rep el monstre per `props` i exposa el slot `actions`. Les pàgines decideixen quins botons hi apareixen. Pinia permet compartir els favorits entre pàgines; es conserven al `localStorage` del navegador.
