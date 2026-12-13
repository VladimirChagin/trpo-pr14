<script setup>
import { onMounted, ref } from 'vue'
import { useItems } from './useItems'
import GameForm from './components/GameForm.vue'
import FilterPanel from './components/FilterPanel.vue'
import ItemList from './components/ItemList.vue'

const creating = ref(false)
const {
  items, filters, states, query, category, favorites, onlyFavorites, loading,
  error, visibleItems, count, refresh, toggleFavorite, reset, insert
} = useItems()

function addGame(game) {
  insert(game)
  creating.value = false
}

onMounted(refresh)
</script>

<template>
  <header><span class="logo">⚄</span> Игротека</header>
  <main>
    <div class="heading">
      <h1>Настольные игры</h1>
      <button v-if="!loading && !error && !creating" class="primary" @click="creating = true">＋ Добавить игру</button>
    </div>
    <GameForm v-if="creating" :filters="filters" :category="category"
      @save="addGame" @cancel="creating = false" />
    <p v-if="loading" role="status">{{ states.loading || 'Загрузка…' }}</p>
    <section v-else-if="error" role="alert">
      <p>{{ states.error || 'Ошибка загрузки данных' }}</p>
      <button @click="refresh">Повторить</button>
    </section>
    <template v-else>
      <FilterPanel v-model:query="query" v-model:category="category"
        v-model:only-favorites="onlyFavorites" :filters="filters" />
      <section v-if="!count" class="empty">
        <h2>{{ states.empty }}</h2>
        <button @click="reset">Сбросить фильтры</button>
      </section>
      <template v-else>
        <p role="status">{{ states.success }} {{ count }} из {{ items.length }}</p>
        <ItemList :items="visibleItems" :favorites="favorites" @select="toggleFavorite" />
      </template>
    </template>
  </main>
</template>
