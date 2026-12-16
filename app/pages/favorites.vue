<script setup>
import { useFavoritesStore } from '~/stores/favoritesStore'

useHead({
  title: 'La meva col·lecció | Receptari',
  meta: [{ name: 'description', content: 'Les teves receptes preferides, totes en un mateix lloc.' }]
})

const favorites = useFavoritesStore()
</script>

<template>
  <div class="page-container favorites-page">
    <section class="favorites-intro">
      <h1>La meva col·lecció</h1>
    </section>

    <div v-if="favorites.favorites.length" class="meal-grid">
      <ItemCard v-for="meal in favorites.favorites" :key="meal.idMeal" :meal="meal">
        <template #actions>
          <button
            class="save-button is-saved"
            type="button"
            :aria-label="`Treure ${meal.strMeal} dels favorits`"
            @click="favorites.removeFavorite(meal.idMeal)"
          >
            ♥ Treure
          </button>
        </template>
      </ItemCard>
    </div>
    <div v-else class="empty-collection">
      <p>Encara no has desat cap recepta.</p>
      <NuxtLink class="primary-button" to="/">Explorar receptes</NuxtLink>
    </div>
  </div>
</template>
