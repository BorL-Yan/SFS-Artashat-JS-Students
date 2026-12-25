# Урок 34 · Качество кода и публикация проекта (GitHub Pages)

[🇦🇲 Հայերեն](34-code-quality-github-pages.md) · 🇷🇺 Русский

Неделя 12 · Среда · 📗 Лекция

> [🏠 Главная](../../README.ru.md) · [⬅️ Урок 33](../33-practice-final-project-start/33-practice-final-project-start.ru.md) · [Урок 35 ➡️](../35-course-review/35-course-review.ru.md)

## 🎯 Цели урока

- Писать чистый и читаемый код
- Тестировать приложение вручную
- Опубликовать проект в интернете

## 💻 Код урока

**До / после**
```js
// ❌ До
function f(a) {
  let x = 0;
  for (let i = 0; i < a.length; i++) { x = x + a[i].s; }
  document.getElementById("r").innerHTML = x / a.length;
}

// ✅ После
function calculateAverage(students) {
  if (students.length === 0) return 0;
  const total = students.reduce((sum, student) => sum + student.score, 0);
  return total / students.length;
}

function showAverage(students) {
  const resultEl = document.querySelector("#averageResult");
  resultEl.textContent = calculateAverage(students).toFixed(1);
}
```

## 🏠 Домашнее задание

- Закончить проект, подготовить 5-минутную презентацию

📅 Проверяется: **Урок 36 (суббота)**

## 📁 Материалы урока

| | |
|---|---|
| [`slides/`](slides/README.ru.md) | Слайды урока (на армянском языке) |
| [`classwork/`](classwork/README.ru.md) | Код, написанный на уроке |
| [`students/`](students/README.ru.md) | Домашние задания и работы учеников на уроке |
