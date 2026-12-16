<script setup>
import { useFavoritesStore } from '~/stores/favoritesStore'

const favorites = useFavoritesStore()
const { item: monster, pending, error } = useItem()

useHead({
  title: () => monster.value
    ? `${monster.value.name} | Bestiario`
    : 'Detalle del monstruo | Bestiario'
})
</script>

<template>
  <div class="page-container detail-page">
    <NuxtLink class="back-link" to="/">← Volver a los monstruos</NuxtLink>

    <p v-if="pending" class="state-message" role="status">
      Cargando monstruo...
    </p>

    <p v-else-if="error" class="state-message error-message" role="alert">
      No se pudo cargar el monstruo.
    </p>

    <p v-else-if="!monster" class="state-message">
      No se encontró este monstruo.
    </p>

    <article v-else>
      <h1>{{ monster.name }}</h1>
      <p>{{ monster.size }} · {{ monster.type }} · {{ monster.alignment }}</p>
      <button
        class="primary-button"
        :aria-pressed="favorites.isFavorite(monster.index)"
        @click="favorites.toggleFavorite(monster)"
      >
        {{ favorites.isFavorite(monster.index) ? 'Quitar de favoritos' : 'Guardar en favoritos' }}
      </button>

      <h2>Datos</h2>
      <ul>
        <li>Clase de armadura: {{ monster.armor_class?.[0]?.value ?? '—' }}</li>
        <li>Puntos de golpe: {{ monster.hit_points }}</li>
        <li>Velocidad: {{ monster.speed?.walk ?? '—' }}</li>
        <li>Desafío: {{ monster.challenge_rating }}</li>
        <li>Experiencia: {{ monster.xp }} PX</li>
      </ul>

      <h2>Características</h2>
      <ul>
        <li>Fuerza: {{ monster.strength }}</li>
        <li>Destreza: {{ monster.dexterity }}</li>
        <li>Constitución: {{ monster.constitution }}</li>
        <li>Inteligencia: {{ monster.intelligence }}</li>
        <li>Sabiduría: {{ monster.wisdom }}</li>
        <li>Carisma: {{ monster.charisma }}</li>
      </ul>

      <section v-if="monster.actions?.length">
        <h2>Acciones</h2>
        <ul>
          <li v-for="action in monster.actions" :key="action.name">
            <strong>{{ action.name }}:</strong> {{ action.desc }}
          </li>
        </ul>
      </section>
    </article>
  </div>
</template>