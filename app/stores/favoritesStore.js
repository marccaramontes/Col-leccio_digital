import { defineStore } from 'pinia'
import { ref } from 'vue'

const STORAGE_KEY = 'receptari-favorites'

export const useFavoritesStore = defineStore('favorites', () => {
  const favorites = ref([])
  const hydrated = ref(false)

  function isFavorite(id) {
    return favorites.value.some((meal) => meal.idMeal === id)
  }

  function save() {
    if (!import.meta.client) return

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites.value))
    } catch (error) {
      console.error('No s’han pogut desar els favorits.', error)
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
        favorites.value = parsed.filter((meal) => meal?.idMeal && meal?.strMeal)
      } else {
        console.error('Les dades desades dels favorits no tenen un format vàlid.')
      }
    } catch (error) {
      console.error('No s’han pogut llegir els favorits desats.', error)
    }
  }

  function addFavorite(meal) {
    if (isFavorite(meal.idMeal)) return

    favorites.value.push({
      idMeal: meal.idMeal,
      strMeal: meal.strMeal,
      strMealThumb: meal.strMealThumb,
      strCategory: meal.strCategory ?? '',
      strArea: meal.strArea ?? ''
    })
    save()
  }

  function removeFavorite(id) {
    favorites.value = favorites.value.filter((meal) => meal.idMeal !== id)
    save()
  }

  function toggleFavorite(meal) {
    if (isFavorite(meal.idMeal)) {
      removeFavorite(meal.idMeal)
    } else {
      addFavorite(meal)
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
