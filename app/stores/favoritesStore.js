import { defineStore } from 'pinia'
import { ref } from 'vue'

const STORAGE_KEY = 'dnd-monster-favorites'

export const useFavoritesStore = defineStore('favorites', () => {
  const favorites = ref([])
  const hydrated = ref(false)

  function isFavorite(index) {
    return favorites.value.some((monster) => monster.index === index)
  }

  function save() {
    if (!import.meta.client) return

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites.value))
    } catch (error) {
      console.error('Could not save monster favorites.', error)
    }
  }

  function hydrate() {
    if (!import.meta.client || hydrated.value) return
    hydrated.value = true

    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (!saved) return

      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed)) {
        favorites.value = parsed.filter((monster) => monster?.index && monster?.name)
      } else {
        console.error('Saved monster favorites have an invalid format.')
      }
    } catch (error) {
      console.error('Could not read saved monster favorites.', error)
    }
  }

  function addFavorite(monster) {
    if (isFavorite(monster.index)) return

    favorites.value.push({
      index: monster.index,
      name: monster.name,
      size: monster.size ?? '',
      type: monster.type ?? '',
      alignment: monster.alignment ?? '',
      challenge_rating: monster.challenge_rating ?? ''
    })
    save()
  }

  function removeFavorite(index) {
    favorites.value = favorites.value.filter((monster) => monster.index !== index)
    save()
  }

  function toggleFavorite(monster) {
    if (isFavorite(monster.index)) {
      removeFavorite(monster.index)
    } else {
      addFavorite(monster)
    }
  }

  return {
    favorites,
    isFavorite,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    hydrate
  }
})
