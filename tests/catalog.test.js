import test from 'node:test'
import assert from 'node:assert/strict'
import { useItems } from '../src/useItems.js'
import broken from '../public/data/broken_items.json' with { type: 'json' }
import games from '../public/data/items.json' with { type: 'json' }
import filters from '../public/data/filters.json' with { type: 'json' }
import states from '../public/data/ui_states.json' with { type: 'json' }

async function read(t, items) {
  const sources = { items, filters, ui_states: states }
  t.mock.method(globalThis, 'fetch', async url => ({
    ok: true, json: async () => sources[url.split('/').pop().split('.')[0]]
  }))
  const catalog = useItems()
  await catalog.refresh()
  return catalog
}

test('игра без длительности остаётся в каталоге', async t => {
  const catalog = await read(t, broken)
  assert.equal(catalog.count.value, 1)
})

test('несколько пробелов между словами', async t => {
  const catalog = await read(t, games)
  catalog.query.value = 'лунная   станция'
  assert.equal(catalog.count.value, 1)
})

test('повторяющиеся id вызывают ошибку', async t => {
  const catalog = await read(t, [games[0], games[0]])
  assert.equal(catalog.error.value, true)
})

test('переключение избранного в отфильтрованном списке', async t => {
  const catalog = await read(t, games)
  catalog.onlyFavorites.value = true
  catalog.toggleFavorite(1)
  assert.equal(catalog.count.value, 1)
  catalog.toggleFavorite(1)
  assert.equal(catalog.count.value, 0)
})
