<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue', 'search'])
</script>

<template>
  <form class="page-search-form" role="search" @submit.prevent="emit('search', props.modelValue)">
    <input
      :value="props.modelValue"
      type="search"
      placeholder="Prova “pasta”, “curry”..."
      aria-label="Cerca receptes"
      @input="emit('update:modelValue', $event.target.value)"
    >
    <button class="primary-button" type="submit">Cercar</button>
  </form>
</template>
