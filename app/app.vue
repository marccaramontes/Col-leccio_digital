<script setup>
import { onMounted } from 'vue'
import { useFavoritesStore } from '~/stores/favoritesStore'

const favorites = useFavoritesStore()

onMounted(() => {
  favorites.hydrate()
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
