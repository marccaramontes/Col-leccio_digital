<script setup>
import { computed } from 'vue'
import { createCommunicationManager } from '~/services/communicationManager'
import { useFavoritesStore } from '~/stores/favoritesStore'

const communicationManager = createCommunicationManager()
const favorites = useFavoritesStore()
const route = useRoute()
const challengeRating = computed(() => String(route.query.cr ?? ''))
const challengeRatings = [
  '0', '1/8', '1/4', '1/2',
  '1', '2', '3', '4', '5', '6', '7', '8', '9', '10',
  '11', '12', '13', '14', '15', '16', '17', '18', '19', '20',
  '21', '22', '23', '24', '25', '26', '27', '28', '29', '30'
]

useHead({
  title: 'Bestiario | D&D'
})

const { data: monsters, pending, error } = await useAsyncData(
  () => `monsters-${challengeRating.value || 'all'}`,
  () => communicationManager.getMonsters({
    challengeRating: challengeRating.value
  }),
  { watch: [challengeRating] }
)

function selectChallengeRating(event) {
  const value = event.target.value
  navigateTo(value ? { path: '/', query: { cr: value } } : '/')
}

function toggleFavorite(monster) {
  favorites.toggleFavorite(monster)
}
</script>

<template>
  <div class="page-container">
    <h1>Bestiario</h1>
    <p>Explora bestias y monstruos de Dungeons & Dragons.</p>

    <label>
      Filtrar por desafío:
      <select :value="challengeRating" @change="selectChallengeRating">
        <option value="">Todos</option>
        <option v-for="rating in challengeRatings" :key="rating" :value="rating">
          {{ rating }}
        </option>
      </select>
    </label>

    <p v-if="pending" role="status">Cargando monstruos...</p>

    <p v-else-if="error" role="alert">
      No se pudieron cargar los monstruos. Comprueba la conexión e inténtalo de nuevo.
    </p>

    <p v-else-if="!monsters?.length">
      No hay monstruos disponibles.
    </p>

    <div v-else class="monster-grid">
      <ItemCard v-for="monster in monsters" :key="monster.index" :monster="monster">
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
  </div>
</template>