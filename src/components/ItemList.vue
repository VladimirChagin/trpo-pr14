<script setup>
import ItemCard from './ItemCard.vue'

defineProps({ items: Array, favorites: Set })
const emit = defineEmits(['select'])
</script>

<template>
  <div class="grid">
    <ItemCard v-for="game in items" :key="game.id" :item="game"
      :favorite="favorites.has(game.id)" @select="emit('select', $event)" />
  </div>
</template>
