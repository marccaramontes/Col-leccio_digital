<script setup>
defineProps({
  meal: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <article class="meal-card">
    <NuxtLink class="meal-image-link" :to="`/item/${meal.idMeal}`">
      <img :src="meal.strMealThumb" :alt="meal.strMeal" loading="lazy">
      <span v-if="meal.strCategory" class="meal-tag">{{ meal.strCategory }}</span>
    </NuxtLink>
    <div class="meal-card-content">
      <NuxtLink class="meal-title" :to="`/item/${meal.idMeal}`">{{ meal.strMeal }}</NuxtLink>
      <slot name="actions" />
    </div>
  </article>
</template>
