<script setup>
import { reactive, ref } from 'vue'

const props = defineProps({ filters: Array, category: String })
const emit = defineEmits(['save', 'cancel'])
const game = reactive({ title: '', category: props.category || props.filters[0], minutes: 30 })
const invalid = ref(false)

function submit() {
  invalid.value = !game.title.trim()
  if (!invalid.value) emit('save', { ...game, title: game.title.trim() })
}
</script>

<template>
  <form @submit.prevent="submit">
    <label>Название
      <input v-model="game.title" maxlength="70" aria-required="true" :aria-invalid="invalid"
        @input="invalid = false">
      <small v-if="invalid" role="alert">Введите название игры</small>
    </label>
    <label>Категория
      <select v-model="game.category"><option v-for="name in filters" :key="name">{{ name }}</option></select>
    </label>
    <label>Время, мин
      <input v-model.number="game.minutes" type="number" min="1" max="600" required>
    </label>
    <button class="primary">Добавить</button>
    <button type="button" @click="emit('cancel')">Отмена</button>
  </form>
</template>
