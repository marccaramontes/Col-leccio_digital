<script setup>
import { ref, watch } from 'vue'
import { useFavoritesStore } from '~/stores/favoritesStore'

const route = useRoute()
const favorites = useFavoritesStore()
const searchText = ref(String(route.query.q ?? ''))
const { query, results, loading, error, search } = useSearch()

if (searchText.value.trim()) {
  await search(searchText.value)
}

watch(
  () => route.query.q,
  (value) => {
    const routeQuery = String(value ?? '').trim()
    searchText.value = routeQuery
    search(routeQuery)
  }
)

useHead({
  title: () => query.value ? `Buscar: ${query.value} | Bestiario` : 'Buscar monstruos | Bestiario',
  meta: [{ name: 'description', content: 'Busca bestias y monstruos de Dungeons & Dragons.' }]
})

function submitSearch(value) {
  searchText.value = value
  navigateTo(value.trim() ? { path: '/search', query: { q: value.trim() } } : '/search')
}

function toggleFavorite(monster) {
  favorites.toggleFavorite(monster)
}
</script>

<template>
  <div class="page-container search-page">
    <section class="search-page-intro">
      <h1>Buscar monstruos</h1>
      <SearchBar v-model="searchText" @search="submitSearch" />
    </section>

    <section v-if="query" class="collection-section">
      <div class="section-heading">
        <div>
          <h2>“{{ query }}”</h2>
        </div>
        <span v-if="results.length" class="result-count">{{ results.length }} monstruos</span>
      </div>

      <div v-if="loading" class="state-message" role="status">Buscando monstruos...</div>
      <div v-else-if="error" class="state-message error-message" role="alert">{{ error }}</div>
      <div v-else-if="!results.length" class="state-message">
        No se encontraron monstruos con ese nombre.
      </div>
      <div v-else class="monster-grid">
        <ItemCard v-for="monster in results" :key="monster.index" :monster="monster">
          <template #actions>
            <button
              class="save-button"
              :class="{ 'is-saved': favorites.isFavorite(monster.index) }"
              type="button"
              :aria-pressed="favorites.isFavorite(monster.index)"
              @click="toggleFavorite(monster)"
            >
              {{ favorites.isFavorite(monster.index) ? 'Guardado' : 'Guardar' }}
            </button>
          </template>
        </ItemCard>
      </div>
    </section>
    <p v-else class="state-message">Escribe el nombre de un monstruo para empezar.</p>
  </div>
</template>
