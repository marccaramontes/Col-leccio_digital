import axios from 'axios'
import { useRuntimeConfig } from '#imports'

export function createCommunicationManager() {
  const config = useRuntimeConfig()
  const api = axios.create({
    baseURL: config.public.apiBase,
    timeout: 10000
  })

  async function getMonsterById(index) {
    const response = await api.get(`/monsters/${index}`)
    return response.data
  }

  async function getMonsters({ name = '', challengeRating = '' } = {}) {
    const params = {}
    if (name.trim()) params.name = name.trim()
    if (challengeRating) params.challenge_rating = challengeRating

    const response = await api.get('/monsters', { params })
    return response.data.results ?? []
  }

  return {
    getMonsters,
    getMonsterById
  }
}
