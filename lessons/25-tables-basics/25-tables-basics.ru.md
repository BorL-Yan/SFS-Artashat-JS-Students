# Урок 25 · Таблицы: HTML-структура и создание с помощью JS

[🇦🇲 Հայերեն](25-tables-basics.md) · 🇷🇺 Русский

Неделя 9 · Среда · 📗 Лекция

> [🏠 Главная](../../README.ru.md) · [⬅️ Урок 24](../24-practice-interactive-forms/24-practice-interactive-forms.ru.md) · [Урок 26 ➡️](../26-interactive-table/26-interactive-table.ru.md)

## 🎯 Цели урока

- Знать HTML-структуру таблицы
- Оформлять таблицу с помощью CSS
- Знать DOM-свойства и методы таблицы
- Строить таблицу из массива объектов с помощью функции «render»

## 💻 Код урока

```html
<table id="studentsTable">
  <caption>Ученики класса</caption>
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">Имя</th>
      <th scope="col">Возраст</th>
      <th scope="col">Баллы</th>
    </tr>
  </thead>
  <tbody></tbody>
  <tfoot>
    <tr>
      <td colspan="3">Средний балл</td>
      <td id="avgCell">—</td>
    </tr>
  </tfoot>
</table>
<p id="cellInfo"></p>
```
```js
const students = [
  { name: "Ани",    age: 14, score: 92 },
  { name: "Давид",  age: 15, score: 67 },
  { name: "Мариам", age: 13, score: 85 }
];

const table = document.querySelector("#studentsTable");
const tbody = table.tBodies[0];
const avgCell = document.querySelector("#avgCell");

function renderTable(data) {
  tbody.replaceChildren(); // очистить старые строки

  data.forEach((student, index) => {
    const row = tbody.insertRow();
    row.insertCell().textContent = index + 1;
    row.insertCell().textContent = student.name;
    row.insertCell().textContent = student.age;
    row.insertCell().textContent = student.score;
  });

  const total = data.reduce((sum, s) => sum + s.score, 0);
  avgCell.textContent = data.length ? (total / data.length).toFixed(1) : "—";
}

renderTable(students);

// Куда мы нажали?
tbody.addEventListener("click", (event) => {
  const cell = event.target.closest("td");
  if (!cell) return;
  const row = cell.parentElement;
  document.querySelector("#cellInfo").textContent =
    `Строка: ${row.sectionRowIndex + 1}, столбец: ${cell.cellIndex + 1}, значение: ${cell.textContent}`;
});
```
```css
table { border-collapse: collapse; width: 100%; }
th, td { border: 1px solid #ddd; padding: 8px 12px; text-align: left; }
thead th { background: #4f46e5; color: white; position: sticky; top: 0; }
tbody tr:nth-child(even) { background: #f3f4f6; }
tbody tr:hover { background: #e0e7ff; }
```

> 💡 `reduce` встречается здесь впервые: это короткая запись цикла-«накопителя». То же вычисление можно написать и циклом `for...of`.

## 🏠 Домашнее задание

- Расписание уроков: массив `[{ day, lesson1, lesson2, lesson3 }]` → таблица; выделить строку сегодняшнего дня (`new Date().getDay()`)

📅 Проверяется: **Урок 26 (пятница)**

## 📁 Материалы урока

| | |
|---|---|
| [`slides/`](slides/README.ru.md) | Слайды урока (на армянском языке) |
| [`classwork/`](classwork/README.ru.md) | Код, написанный на уроке |
| [`students/`](students/README.ru.md) | Домашние задания и работы учеников на уроке |
