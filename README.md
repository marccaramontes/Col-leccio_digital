# Receptari — El col·leccionista digital

Aplicació web desenvolupada amb Nuxt 4, Vue 3, Axios i Pinia. Permet cercar receptes, explorar-les per categoria, consultar-ne els ingredients i la preparació i desar-les en una col·lecció personal.

Les dades provenen de l'API pública [TheMealDB](https://www.themealdb.com/api.php).

## Requisits

- Node.js 20 o superior
- npm

## Instal·lació i execució

```bash
npm install
npm run dev
```

Obre l'adreça que mostra Nuxt (normalment `http://localhost:3000`).

## Fase 1: estructura i navegació

Nuxt crea les rutes a partir dels fitxers de `app/pages/`, sense configurar cap router:

- `index.vue` → `/`
- `search.vue` → `/search`
- `favorites.vue` → `/favorites`
- `item/[id].vue` → `/item/:id`

`app/app.vue` mostra el layout i la pàgina activa amb `<NuxtLayout>` i `<NuxtPage>`. El layout comú de `app/layouts/default.vue` posa la capçalera i el peu al voltant del contingut mitjançant `<slot />`. Cada pàgina defineix el seu títol amb `useHead()`.

La ruta anterior `/meals/:id` es manté com a àlies de la nova ruta `/item/:id`.

## Fase 2: comunicació amb l'API

La URL base de TheMealDB està a `runtimeConfig.public.apiBase`, dins de `nuxt.config.js`. Les peticions Axios estan centralitzades a `app/services/communicationManager.js`, que proporciona les funcions per consultar categories, cercar, filtrar per categoria i obtenir una recepta pel seu identificador.

Les pàgines `index.vue`, `search.vue` i `item/[id].vue` utilitzen aquest servei. `app/components/ItemCard.vue` rep una recepta per `props` i en mostra la imatge i el títol, a més de permetre obrir-ne el detall i desar-la.

## Fase 3: composables

`app/composables/useSearch.js` utilitza el CommunicationManager per cercar receptes i retorna el text de cerca, els resultats, l'estat de càrrega, l'error i la funció `search()`. Nuxt importa automàticament `useSearch()` a les pàgines.

La pàgina Search fa servir el component `SearchBar.vue` per editar el text i emetre l'esdeveniment de cerca. Així, la pàgina mostra els estats i els resultats sense fer peticions HTTP directament.

## Fase 4: favorits amb Pinia

El store de Composition API `app/stores/favoritesStore.js` afegeix, elimina i comprova favorits evitant duplicats. També els desa a `localStorage` des del client.

`ItemCard.vue` només mostra la recepta i exposa el slot `actions`; Search, Inici i Favorites decideixen quins botons hi apareixen.

## Fase 5: detall i càrrega amb Nuxt

`app/composables/useItem.js` recupera l'identificador dinàmic amb `useRoute()` i utilitza `useAsyncData()` juntament amb el CommunicationManager per carregar el detall. La pàgina `item/[id].vue` mostra l'estat de càrrega, els detalls i els errors.

## Construcció

```bash
npm run build
npm run preview
```

Els favorits es guarden al `localStorage` del navegador.
