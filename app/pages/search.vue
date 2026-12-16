<script setup>
import { ref, watch } from 'vue'
import { useFavoritesStore } from '~/stores/favoritesStore'

const route = useRoute()
const favorites = useFavoritesStore()
const searchText = ref(String(route.query.q ?? ''))
const { query, results, loading, error, search } = useSearch()

watch(
  () => route.query.q,
  (value) => {
    const routeQuery = String(value ?? '').trim()
    searchText.value = routeQuery
    search(routeQuery)
  },
  { immediate: true }
)

useHead({
  title: () => query.value ? `Cerca: ${query.value} | Receptari` : 'Cercar receptes | Receptari',
  meta: [{ name: 'description', content: 'Cerca receptes pel seu nom al receptari digital.' }]
})

function submitSearch(value) {
  searchText.value = value
  navigateTo(value.trim() ? { path: '/search', query: { q: value.trim() } } : '/search')
}

function toggleFavorite(meal) {
  favorites.toggleFavorite(meal)
}
</script>

<template>
  <div class="page-container search-page">
    <section class="search-page-intro">
      <h1>Cerca receptes</h1>
      <SearchBar v-model="searchText" @search="submitSearch" />
    </section>

    <section v-if="query" class="collection-section">
      <div class="section-heading">
        <div>
          <h2>“{{ query }}”</h2>
        </div>
        <span v-if="results.length" class="result-count">{{ results.length }} receptes</span>
      </div>

      <div v-if="loading" class="state-message" role="status">Buscant receptes...</div>
      <div v-else-if="error" class="state-message error-message" role="alert">{{ error }}</div>
      <div v-else-if="!results.length" class="state-message">
        No hem trobat receptes amb aquest nom. Prova una altra cerca.
      </div>
      <div v-else class="meal-grid">
        <ItemCard v-for="meal in results" :key="meal.idMeal" :meal="meal">
          <template #actions>
            <button
              class="save-button"
              :class="{ 'is-saved': favorites.isFavorite(meal.idMeal) }"
              type="button"
              :aria-pressed="favorites.isFavorite(meal.idMeal)"
              @click="toggleFavorite(meal)"
            >
              {{ favorites.isFavorite(meal.idMeal) ? '♥ Desat' : '♡ Desar' }}
            </button>
          </template>
        </ItemCard>
      </div>
    </section>
    <p v-else class="state-message">Escriu el nom d’una recepta o d’un ingredient per començar.</p>
  </div>
</template>
