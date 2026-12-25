# Урок 31 · AI-ассистенты в редакторе кода и отладка

[🇦🇲 Հայերեն](31-ai-in-editor-debugging.md) · 🇷🇺 Русский

Неделя 11 · Среда · 📗 Лекция

> [🏠 Главная](../../README.ru.md) · [⬅️ Урок 30](../30-practice-ai-tutor/30-practice-ai-tutor.ru.md) · [Урок 32 ➡️](../32-fetch-json-api/32-fetch-json-api.ru.md)

## 🎯 Цели урока

- Познакомиться с AI-ассистентами в VS Code (inline-подсказки и чат)
- Освоить системный подход к отладке (debugging)
- Использовать AI для code review и рефакторинга
- Знать риски
- Получить задание итогового проекта

## 💻 Код урока

**Для отладки** *(самая частая ошибка)*
```html
<!-- ❌ script подключён в <head>, элементов ещё нет -->
<head>
  <script src="script.js"></script>
</head>
<body>
  <button id="startBtn">Начать</button>
</body>
```
```js
const startBtn = document.querySelector("#startBtn");
startBtn.addEventListener("click", () => alert("Начали!"));
// TypeError: Cannot read properties of null (reading 'addEventListener')
```

## 🏠 Домашнее задание

- Выбрать идею итогового проекта и написать описание (spec) на 1 страницу: название, что делает, для кого, 5 основных возможностей, нарисованный от руки эскиз страницы

📅 Проверяется: **Урок 32 (пятница)**

## 📁 Материалы урока

| | |
|---|---|
| [`slides/`](slides/README.ru.md) | Слайды урока (на армянском языке) |
| [`classwork/`](classwork/README.ru.md) | Код, написанный на уроке |
| [`students/`](students/README.ru.md) | Домашние задания и работы учеников на уроке |
