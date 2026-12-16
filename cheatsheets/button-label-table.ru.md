# Шпаргалка · `button`, `label`, `input`, `table`

[🇦🇲 Հայերեն](button-label-table.md) · 🇷🇺 Русский

> [🏠 Главная](../README.ru.md)

Свойства и методы, которые мы используем на уроках 20–27 и в итоговом проекте.

## `<button>`

**HTML-атрибуты и JS-свойства**

| Атрибут / свойство | Описание | Пример на JS |
|---|---|---|
| `type` | `"button"` (обычная кнопка), `"submit"` (отправляет форму; внутри формы — по умолчанию), `"reset"` (очищает форму) | `btn.type = "button"` |
| `disabled` | Кнопка отключена, на неё нельзя нажать | `btn.disabled = true` |
| `textContent` | Текст кнопки | `btn.textContent = "Начать"` |
| `innerHTML` | Текст + HTML (например, значок); только для надёжного содержимого | `btn.innerHTML = "<b>OK</b>"` |
| `id`, `className` | Идентификатор и классы | `btn.id = "startBtn"` |
| `classList` | Управление классами | `btn.classList.toggle("active")` |
| `style` | Inline-стили | `btn.style.backgroundColor = "gold"` |
| `dataset` | Атрибуты `data-*` | `btn.dataset.color` ← `data-color="red"` |
| `title` | Подсказка при наведении мыши | `btn.title = "Нажми меня"` |
| `name`, `value` | Отправляются вместе с формой | `btn.value = "yes"` |
| `autofocus` | Фокус при открытии страницы | `<button autofocus>` |
| `form` | Форма, к которой относится кнопка (только чтение) | `btn.form` |

**Методы**

| Метод | Описание |
|---|---|
| `addEventListener(type, fn)` | Добавить обработчик события |
| `removeEventListener(type, fn)` | Удалить обработчик |
| `click()` | Программное «нажатие» |
| `focus()` / `blur()` | Дать / убрать фокус |

**События** — `click`, `dblclick`, `mouseenter`, `mouseleave`, `mousedown`, `mouseup`, `focus`, `blur`

**CSS-состояния** — `:hover`, `:active`, `:focus`, `:focus-visible`, `:disabled`

## `<label>`

| Атрибут / свойство | Описание | Пример на JS |
|---|---|---|
| `for` (HTML) / `htmlFor` (JS) | `id` связанного поля | `label.htmlFor = "email"` |
| `control` | Связанное поле (только чтение) | `label.control.focus()` |
| `form` | Форма связанного поля (только чтение) | `label.form` |
| `textContent` / `innerText` | Текст метки | `label.textContent = "Громкость: 70%"` |
| `id`, `classList`, `style` | Как у любого элемента | `label.classList.add("error")` |

**Связанное свойство у `input`** — `input.labels` (список всех `label` этого поля)

**Поведение**
- Клик по `label` передаёт фокус полю, а у checkbox/radio — ставит или снимает отметку
- Экранные дикторы читают `label`, когда фокус находится на поле ♿
- 2 способа связать:
```html
<!-- 1. for + id -->
<label for="email">Email</label>
<input id="email" type="email">

<!-- 2. Вложенный -->
<label>
  <input type="checkbox"> Запомнить меня
</label>
```

## `<input>` (кратко, для работы с `label`)

| Свойство | Описание |
|---|---|
| `value` | Значение (**всегда текст**) |
| `valueAsNumber` | Значение как число (`number`, `range`, `date`) |
| `checked` | Отмечено? (checkbox, radio) |
| `type` | Тип поля (можно менять, например `password` → `text`) |
| `placeholder` | Текст-подсказка |
| `disabled`, `readOnly`, `required` | Состояния |
| `min`, `max`, `step`, `minLength`, `maxLength` | Ограничения |
| `labels` | Связанные `label` |

**События** — `input` (при каждом изменении), `change` (когда изменение завершено), `focus`, `blur`, `keydown`

## `<table>`

**Структура**

| Элемент | Роль |
|---|---|
| `<table>` | Таблица |
| `<caption>` | Заголовок |
| `<thead>` | Строки шапки |
| `<tbody>` | Основные данные |
| `<tfoot>` | Итоговые строки |
| `<tr>` | Строка |
| `<th>` | Ячейка заголовка (`scope="col"` / `scope="row"`) |
| `<td>` | Ячейка данных (`colspan`, `rowspan`) |

**Свойства и методы объекта `table`**

| Свойство / метод | Описание | Пример |
|---|---|---|
| `rows` | Все строки таблицы | `table.rows.length` |
| `tBodies` | Все `tbody` | `table.tBodies[0]` |
| `tHead`, `tFoot`, `caption` | Соответствующие части | `table.tHead` |
| `insertRow(index)` | Новая строка (без аргумента или с `-1` — в конце) | `table.insertRow()` |
| `deleteRow(index)` | Удалить строку | `table.deleteRow(1)` |
| `createTHead()`, `createTFoot()`, `createCaption()`, `createTBody()` | Создать части | `table.createCaption().textContent = "Журнал"` |
| `deleteTHead()`, `deleteTFoot()`, `deleteCaption()` | Удалить части | `table.deleteCaption()` |

**`tbody` / `thead` / `tfoot`** — `rows`, `insertRow()`, `deleteRow()`

**`tr` (строка)**

| Свойство / метод | Описание |
|---|---|
| `cells` | Ячейки строки |
| `insertCell(index)` | Новая ячейка |
| `deleteCell(index)` | Удалить ячейку |
| `rowIndex` | Индекс строки во всей таблице |
| `sectionRowIndex` | Индекс строки в своей части (`tbody`) |

**`td` / `th` (ячейка)**

| Свойство | Описание |
|---|---|
| `cellIndex` | Индекс ячейки в строке |
| `colSpan`, `rowSpan` | Объединение |
| `textContent` | Текст ячейки |
| `scope` (`th`) | `"col"` или `"row"` |

**Полезный CSS** — `border-collapse: collapse`, `tbody tr:nth-child(even)`, `tr:hover`, `thead th { position: sticky; top: 0; }`
