# Практическая работа №13 — Игротека на Composition API

Vue 3, JavaScript, Vite. Для запуска нужны Git, Node.js 24.12+ и npm. Набор данных составлен самостоятельно.

```sh
git clone -b composition-api https://github.com/VladimirChagin/trpo-pr13.git
cd trpo-pr13
npm ci
npm run dev
```

Откройте адрес Local из терминала. Для production выполните `npm run build`, затем `npm run preview`.

Ветка main хранит исходную работу №12. В composition-api сохранены поиск, категории, избранное и добавление игр на время сеанса.

## Карта миграции

| В №12 | В №13 | Назначение |
|---|---|---|
| data.items | ref([]) в useItems | Загрузка и вставка игр |
| data.title, genre, minutes | reactive в GameForm | Единый объект полей формы |
| computed.visibleItems | computed в useItems | Фильтрация по трём условиям |
| methods.toggleFavorite | функция toggleFavorite | Переключение избранного по id |
| mounted | onMounted(refresh) в App | Первое чтение данных |
| props и emits | defineProps и defineEmits в ItemCard | Карточка получает игру и сообщает id |

В src/useItems.js состояние и операции каталога объединены в composable. Его можно вызвать без разметки и проверить отдельно. В JavaScript к ref обращаемся через .value, в шаблоне Vue разворачивает его автоматически. Если собрать всё в одном setup, проверка формы окажется связана с загрузкой каталога. Поэтому GameForm отвечает за поля и проверку, App связывает компоненты, а catalog.js читает и проверяет JSON.

## Сравнение веток

В public/data лежат игры, категории, сообщения, migration_map.csv и edge_cases.json. Для проверки в обеих версиях выберите «Стратегии» (2 игры), введите « ЛУН » (1), отметьте игру сердцем и включите избранное. При поиске «абвгд» появляется сброс фильтров. Название из пробелов вызывает ошибку, корректная запись появляется первой. При подмене items.json на [] видна пустая выдача, при записи только с id — ошибка с кнопкой повтора.
