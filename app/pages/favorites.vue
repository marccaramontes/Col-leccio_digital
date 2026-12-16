<script setup>
import { useFavoritesStore } from '~/stores/favoritesStore'

useHead({
  title: 'Monstruos favoritos | Bestiario',
  meta: [{ name: 'description', content: 'Tu colección personal de monstruos.' }]
})

const favorites = useFavoritesStore()
</script>

<template>
  <div class="page-container favorites-page">
    <section class="favorites-intro">
      <h1>Mis monstruos favoritos</h1>
    </section>

    <div v-if="favorites.favorites.length" class="monster-grid">
      <ItemCard v-for="monster in favorites.favorites" :key="monster.index" :monster="monster">
        <template #actions>
          <button
            class="save-button is-saved"
            type="button"
            :aria-label="`Quitar ${monster.name} de favoritos`"
            @click="favorites.removeFavorite(monster.index)"
          >
            Quitar
          </button>
        </template>
      </ItemCard>
    </div>
    <div v-else class="empty-collection">
      <p>Aún no has guardado ningún monstruo.</p>
      <NuxtLink class="primary-button" to="/">Explorar monstruos</NuxtLink>
    </div>
  </div>
</template>
