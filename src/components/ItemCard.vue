<script setup>
defineProps({ item: Object, favorite: Boolean })
const emit = defineEmits(['select'])
</script>

<template>
  <article>
    <div class="cover" :class="'art-' + (item.id % 6)" aria-hidden="true"></div>
    <button class="heart" :aria-label="'Избранное — ' + item.title" :aria-pressed="favorite"
      @click="emit('select', item.id)">{{ favorite ? '♥' : '♡' }}</button>
    <h2>{{ item.title }}</h2>
    <footer>{{ item.category }} <span>{{ item.minutes == null ? 'Время не указано' : item.minutes + ' мин' }}</span></footer>
  </article>
</template>
