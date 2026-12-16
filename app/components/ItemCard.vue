<script setup>
defineProps({
  monster: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <article class="monster-card">
    <NuxtLink class="monster-link" :to="`/item/${monster.index}`">
      <div class="monster-placeholder">{{ monster.type || 'Bestia' }}</div>
    </NuxtLink>
    <div class="monster-card-content">
      <div>
        <NuxtLink class="monster-title" :to="`/item/${monster.index}`">
          {{ monster.name }}
        </NuxtLink>
        <p class="monster-type">
          {{ monster.size }}<span v-if="monster.size && monster.type"> · </span>{{ monster.type }}
        </p>
      </div>
      <slot name="actions" />
    </div>
  </article>
</template>
