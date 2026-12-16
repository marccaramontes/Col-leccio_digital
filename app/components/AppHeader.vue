<script setup>
import { ref, watch } from 'vue'
import { useFavoritesStore } from '~/stores/favoritesStore'

const favorites = useFavoritesStore()
const route = useRoute()
const searchText = ref('')

watch(
  () => route.query.q,
  (value) => {
    searchText.value = String(value ?? '')
  },
  { immediate: true }
)

function submitSearch() {
  const query = searchText.value.trim()
  navigateTo(query ? { path: '/search', query: { q: query } } : '/search')
}
</script>

<template>
  <header class="site-header">
    <NuxtLink class="brand" to="/" aria-label="Inicio del bestiario">
      Bestiario
    </NuxtLink>

    <form class="header-search" role="search" @submit.prevent="submitSearch">
      <input v-model="searchText" type="search" placeholder="Busca una recepta..." aria-label="Busca una recepta">
      <button type="submit">Cercar</button>
    </form>

    <nav class="header-nav" aria-label="Navegació principal">
      <NuxtLink to="/">Explora</NuxtLink>
      <NuxtLink class="favorites-link" to="/favorites">
        <span>La meva col·lecció</span>
        <span class="favorite-count">{{ favorites.favorites.length }}</span>
      </NuxtLink>
    </nav>
  </header>
</template>
