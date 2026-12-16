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
      const searchResults = await communicationManager.searchItems(query.value)
      if (currentSearch === searchNumber) {
        results.value = searchResults
      }
    } catch (requestError) {
      if (currentSearch === searchNumber) {
        console.error('No s’ha pogut completar la cerca.', requestError)
        error.value = 'No s’ha pogut completar la cerca. Comprova la connexió i torna-ho a provar.'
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
