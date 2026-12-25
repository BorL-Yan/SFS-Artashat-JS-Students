# Урок 26 · Интерактивная таблица: добавление, удаление, сортировка, поиск

[🇦🇲 Հայերեն](26-interactive-table.md) · 🇷🇺 Русский

Неделя 9 · Пятница · 📗 Лекция

> [🏠 Главная](../../README.ru.md) · [⬅️ Урок 25](../25-tables-basics/25-tables-basics.ru.md) · [Урок 27 ➡️](../27-practice-gradebook/27-practice-gradebook.ru.md)

## 🎯 Цели урока

- Добавлять строки из формы (`label` + `input` + `button`)
- Удалять строки кнопкой, созданной в каждой строке (event delegation)
- Сортировать и фильтровать данные
- Сохранять данные в `localStorage`

## 💻 Код урока

```html
<form id="addForm">
  <label for="nameField">Имя</label>
  <input id="nameField" required>
  <label for="scoreField">Баллы</label>
  <input id="scoreField" type="number" min="0" max="100" required>
  <button type="submit">➕ Добавить</button>
</form>

<label for="search">🔍 Поиск:</label>
<input id="search" type="search" placeholder="Имя...">

<table id="table">
  <thead>
    <tr>
      <th data-sort="name">Имя</th>
      <th data-sort="score">Баллы</th>
      <th>Действие</th>
    </tr>
  </thead>
  <tbody></tbody>
</table>
<label id="countLabel">Всего: 0</label>
```
```js
let students = loadData();
let sortKey = null;
let sortAsc = true;

const tbody = document.querySelector("#table tbody");
const form = document.querySelector("#addForm");
const searchInput = document.querySelector("#search");
const countLabel = document.querySelector("#countLabel");

// --- Сохранение ---
function saveData() {
  localStorage.setItem("students", JSON.stringify(students));
}
function loadData() {
  const saved = localStorage.getItem("students");
  return saved ? JSON.parse(saved) : [];
}

// --- Render ---
function render() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = students.filter(s => s.name.toLowerCase().includes(query));

  if (sortKey) {
    visible.sort((a, b) => {
      const result = sortKey === "name"
        ? a.name.localeCompare(b.name, "ru")
        : a.score - b.score;
      return sortAsc ? result : -result;
    });
  }

  tbody.replaceChildren();
  visible.forEach(student => {
    const row = tbody.insertRow();
    row.insertCell().textContent = student.name;

    const scoreCell = row.insertCell();
    scoreCell.textContent = student.score;
    if (student.score < 50) scoreCell.classList.add("low");
    if (student.score >= 90) scoreCell.classList.add("high");

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️ Удалить";
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.dataset.id = student.id;
    row.insertCell().append(deleteBtn);
  });

  countLabel.textContent = `Всего: ${visible.length}`;
}

// --- Добавление ---
form.addEventListener("submit", (event) => {
  event.preventDefault();
  students.push({
    id: Date.now(),
    name: form.nameField.value.trim(),
    score: Number(form.scoreField.value)
  });
  saveData();
  render();
  form.reset();
  form.nameField.focus();
});

// --- Удаление (event delegation) ---
tbody.addEventListener("click", (event) => {
  const btn = event.target.closest(".delete-btn");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  students = students.filter(s => s.id !== id);
  saveData();
  render();
});

// --- Сортировка ---
document.querySelectorAll("th[data-sort]").forEach(th => {
  th.addEventListener("click", () => {
    const key = th.dataset.sort;
    sortAsc = sortKey === key ? !sortAsc : true;
    sortKey = key;
    render();
  });
});

// --- Поиск ---
searchInput.addEventListener("input", render);

render();
```

## 🏠 Домашнее задание

- В итоговый код добавить значки ▲▼ в тот `th`, по которому отсортирована таблица
- Кнопка «Удалить всё» с подтверждением через `confirm()`

📅 Проверяется: **Урок 28 (среда)**

## 📁 Материалы урока

| | |
|---|---|
| [`slides/`](slides/README.ru.md) | Слайды урока (на армянском языке) |
| [`classwork/`](classwork/README.ru.md) | Код, написанный на уроке |
| [`students/`](students/README.ru.md) | Домашние задания и работы учеников на уроке |
