import { ref } from 'vue'
import { createCommunicationManager } from '~/services/communicationManager'

export function useSearch() {
  const communicationManager = createCommunicationManager()
  const query = ref('')
  const results = ref([])
  const loading = ref(false)
  const error = ref('')
  let searchNumber = 0

  async function search(searchQuery) {
    const currentSearch = ++searchNumber
    query.value = searchQuery.trim()
    results.value = []
    error.value = ''

    if (!query.value) {
      loading.value = false
      return
    }

    loading.value = true
    try {
      const searchResults = await communicationManager.getMonsters({
        name: query.value
      })
      if (currentSearch === searchNumber) {
        results.value = searchResults
      }
    } catch (requestError) {
      if (currentSearch === searchNumber) {
        console.error('No se pudo completar la búsqueda de monstruos.', requestError)
        error.value = 'No se pudo completar la búsqueda. Comprueba la conexión e inténtalo de nuevo.'
      }
    } finally {
      if (currentSearch === searchNumber) {
        loading.value = false
      }
    }
  }

  return {
    query,
    results,
    loading,
    error,
    search
  }
}
