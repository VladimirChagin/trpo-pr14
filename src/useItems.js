import { computed, ref } from 'vue'
import { loadCatalog } from './catalog.js'

export function useItems() {
  const items = ref([])
  const filters = ref([])
  const states = ref({})
  const query = ref('')
  const category = ref('')
  const favorites = ref([])
  const onlyFavorites = ref(false)
  const loading = ref(true)
  const error = ref(false)

  function normalize(text) {
    return text.trim().toLowerCase().replace(/\s+/g, ' ')
  }

  const visibleItems = computed(() => {
    const term = normalize(query.value)
    return items.value.filter(game =>
      (!category.value || game.category === category.value) &&
      (!onlyFavorites.value || favorites.value.includes(game.id)) &&
      normalize(game.title).includes(term)
    )
  })
  const count = computed(() => visibleItems.value.length)

  async function refresh() {
    loading.value = true
    error.value = false
    try {
      const catalog = await loadCatalog(messages => { states.value = messages })
      items.value = catalog.items
      filters.value = catalog.filters
    } catch {
      error.value = true
    } finally {
      loading.value = false
    }
  }

  function toggleFavorite(id) {
    if (favorites.value.includes(id)) {
      favorites.value = favorites.value.filter(value => value !== id)
    } else {
      favorites.value.push(id)
    }
  }

  function reset() {
    category.value = ''
    query.value = ''
    onlyFavorites.value = false
  }

  function insert(game) {
    const id = items.value.reduce((max, entry) => Math.max(max, entry.id), 0) + 1
    items.value.unshift({ ...game, id })
    reset()
  }

  return {
    items, filters, states, query, category, favorites, onlyFavorites, loading,
    error, visibleItems, count, refresh, toggleFavorite, reset, insert
  }
}
