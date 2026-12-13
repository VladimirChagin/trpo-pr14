import { useItems } from './src/useItems.js'
import cases from './public/data/performance_cases.json' with { type: 'json' }

for (const { size, step } of cases) {
  const catalog = useItems()
  catalog.items.value = Array.from({ length: size }, (_, id) => ({ id, title: 'Игра ' + id }))
  catalog.onlyFavorites.value = true
  const samples = []
  for (let i = 0; i < 12; i++) {
    catalog.favorites.value = new Set(Array.from({ length: size / step }, (_, k) => k * step))
    const start = performance.now()
    if (catalog.count.value !== size / step) throw new Error('Неверный результат')
    if (i > 0) samples.push(performance.now() - start)
  }
  console.log(size, samples.sort((a, b) => a - b)[5].toFixed(3), 'ms')
}
