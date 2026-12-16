<script setup>
import { computed } from 'vue'
import { createCommunicationManager } from '~/services/communicationManager'
import { useFavoritesStore } from '~/stores/favoritesStore'

const communicationManager = createCommunicationManager()
const favorites = useFavoritesStore()

useHead({
  title: 'Inici | Receptari',
  meta: [{ name: 'description', content: 'Explora receptes i troba inspiració per al teu pròxim plat.' }]
})

const route = useRoute()
const searchQuery = computed(() => String(route.query.q ?? '').trim())
const selectedCategory = computed(() => String(route.query.category ?? '').trim())
const requestKey = computed(() => `collection-${searchQuery.value}-${selectedCategory.value}`)

const { data: meals, pending, error } = await useAsyncData(
  requestKey,
  () => selectedCategory.value
    ? communicationManager.getItemsByCategory(selectedCategory.value)
    : communicationManager.searchItems(searchQuery.value || 'chicken'),
  { watch: [searchQuery, selectedCategory] }
)

const { data: categories } = await useAsyncData(
  'meal-categories',
  () => communicationManager.getCategories()
)

const heading = computed(() => {
  if (selectedCategory.value) return selectedCategory.value
  if (searchQuery.value) return `Resultats per “${searchQuery.value}”`
  return 'Idees per llepar-se’n els dits'
})

function selectCategory(category) {
  navigateTo({ path: '/', query: { category } })
}

function toggleFavorite(meal) {
  favorites.toggleFavorite(meal)
}
</script>

<template>
  <div class="page-container">
    <section class="hero">
      <div class="hero-copy">
        <h1>Receptes</h1>
        <p class="hero-description">Busca receptes, explora categories i desa els teus plats preferits.</p>
      </div>
    </section>

    <section class="category-section" aria-labelledby="category-title">
      <div class="section-heading compact-heading">
        <div>
          <h2 id="category-title">Què et ve de gust?</h2>
        </div>
        <NuxtLink v-if="selectedCategory || searchQuery" class="text-link" to="/">Veure totes <span>↗</span></NuxtLink>
      </div>
      <div class="category-list">
        <button
          v-for="category in categories || []"
          :key="category.idCategory"
          class="category-chip"
          :class="{ 'is-active': selectedCategory === category.strCategory }"
          type="button"
          @click="selectCategory(category.strCategory)"
        >
          {{ category.strCategory }}
        </button>
      </div>
    </section>

    <section id="collection" class="collection-section">
      <div class="section-heading">
        <div>
          <h2>{{ heading }}</h2>
        </div>
        <span v-if="meals?.length" class="result-count">{{ meals.length }} receptes</span>
      </div>

      <div v-if="pending" class="state-message" role="status">Buscant receptes delicioses...</div>
      <div v-else-if="error" class="state-message error-message" role="alert">
        No s’han pogut carregar les receptes. Comprova la connexió i torna-ho a provar.
      </div>
      <div v-else-if="!meals?.length" class="state-message">
        No hem trobat receptes. Prova una altra cerca o categoria.
      </div>
      <div v-else class="meal-grid">
        <ItemCard v-for="meal in meals" :key="meal.idMeal" :meal="meal">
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
  </div>
</template>
