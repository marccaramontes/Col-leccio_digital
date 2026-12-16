import { computed } from 'vue'
import { createCommunicationManager } from '~/services/communicationManager'

export function useItem() {
  const route = useRoute()
  const communicationManager = createCommunicationManager()
  const id = computed(() => String(route.params.id))

  const { data: item, pending, error } = useAsyncData(
    () => `meal-${id.value}`,
    () => communicationManager.getItemById(id.value),
    { watch: [id] }
  )

  return {
    id,
    item,
    pending,
    error
  }
}
