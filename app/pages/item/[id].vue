<script setup>
import { computed } from 'vue'
import { useFavoritesStore } from '~/stores/favoritesStore'

definePageMeta({
  alias: ['/meals/:id']
})

const favorites = useFavoritesStore()
const { item: meal, pending, error } = useItem()

useHead({
  title: () => meal.value ? `${meal.value.strMeal} | Receptari` : 'Detall de recepta | Receptari'
})

const ingredients = computed(() => {
  if (!meal.value) return []
  return Array.from({ length: 20 }, (_, index) => {
    const number = index + 1
    const ingredient = meal.value[`strIngredient${number}`]?.trim()
    const measure = meal.value[`strMeasure${number}`]?.trim()
    return ingredient ? { ingredient, measure } : null
  }).filter(Boolean)
})

const instructions = computed(() => (meal.value?.strInstructions ?? '')
  .split(/\r?\n/)
  .map((step) => step.trim())
  .filter(Boolean))
</script>

<template>
  <div class="page-container detail-page">
    <NuxtLink class="back-link" to="/">← Tornar a explorar</NuxtLink>
    <div v-if="pending" class="state-message" role="status">Carregant la recepta...</div>
    <div v-else-if="error" class="state-message error-message" role="alert">No s’ha pogut carregar aquesta recepta.</div>
    <div v-else-if="!meal" class="state-message">Aquesta recepta no existeix o ja no està disponible.</div>
    <article v-else class="recipe-detail">
      <div class="detail-photo">
        <img :src="meal.strMealThumb" :alt="meal.strMeal">
        <span class="meal-tag">{{ meal.strCategory }}</span>
      </div>
      <div class="detail-content">
        <p class="eyebrow">{{ meal.strArea }} CUISINE <span v-if="meal.strTags">· {{ meal.strTags.replaceAll(',', ' · ') }}</span></p>
        <h1>{{ meal.strMeal }}</h1>
        <button
          class="primary-button"
          :class="{ 'is-saved': favorites.isFavorite(meal.idMeal) }"
          type="button"
          :aria-pressed="favorites.isFavorite(meal.idMeal)"
          @click="favorites.toggleFavorite(meal)"
        >
          {{ favorites.isFavorite(meal.idMeal) ? '♥ A la teva col·lecció' : '♡ Afegir a la col·lecció' }}
        </button>

        <section class="recipe-block">
          <div class="section-heading detail-section-heading">
            <h2>Ingredients</h2>
            <span class="result-count">{{ ingredients.length }} ingredients</span>
          </div>
          <ul class="ingredient-list">
            <li v-for="item in ingredients" :key="item.ingredient">
              <span>{{ item.ingredient }}</span><span>{{ item.measure }}</span>
            </li>
          </ul>
        </section>

        <section class="recipe-block">
          <div class="section-heading detail-section-heading">
            <h2>Preparació</h2>
          </div>
          <ol class="instruction-list">
            <li v-for="(step, index) in instructions" :key="index">
              <span class="step-number">{{ String(index + 1).padStart(2, '0') }}</span>
              <p>{{ step }}</p>
            </li>
          </ol>
        </section>
        <a v-if="meal.strYoutube" class="text-link video-link" :href="meal.strYoutube" target="_blank" rel="noopener noreferrer">
          Mira el vídeo de la recepta <span>↗</span>
        </a>
      </div>
    </article>
  </div>
</template>
