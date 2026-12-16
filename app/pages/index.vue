<script setup>
import { createCommunicationManager } from '~/services/communicationManager'
import { useFavoritesStore } from '~/stores/favoritesStore'

const communicationManager = createCommunicationManager()
const favorites = useFavoritesStore()

useHead({
  title: 'Bestiario | D&D'
})

const { data: monsters, pending, error } = await useAsyncData(
  'monsters',
  () => communicationManager.getMonsters()
)

function toggleFavorite(monster) {
  favorites.toggleFavorite(monster)
}
</script>

<template>
  <div class="page-container">
    <h1>Bestiario</h1>
    <p>Explora bestias y monstruos de Dungeons & Dragons.</p>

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