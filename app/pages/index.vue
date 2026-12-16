<script setup>
import { createCommunicationManager } from '~/services/communicationManager'

const communicationManager = createCommunicationManager()

useHead({
  title: 'Bestiario | Receptari'
})

const { data: monsters, pending, error } = await useAsyncData(
  'monsters',
  () => communicationManager.getMonsters()
)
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

    <ul v-else>
      <li v-for="monster in monsters" :key="monster.index">
        <NuxtLink :to="`/item/${monster.index}`">
          {{ monster.name }}
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>