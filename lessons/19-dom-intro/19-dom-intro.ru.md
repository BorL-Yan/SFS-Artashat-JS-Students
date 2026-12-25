# Урок 19 · Введение в DOM: как JS «общается» с HTML

[🇦🇲 Հայերեն](19-dom-intro.md) · 🇷🇺 Русский

Неделя 7 · Среда · 📗 Лекция

> [🏠 Главная](../../README.ru.md) · [⬅️ Урок 18](../18-practice-midterm-data/18-practice-midterm-data.ru.md) · [Урок 20 ➡️](../20-button-events/20-button-events.ru.md)

## 🎯 Цели урока

- Понять, что такое DOM
- Находить элементы на странице
- Менять текст, стиль, классы (class) и атрибуты элементов
- Создавать и удалять элементы

## 💻 Код урока

```html
<h1 id="title">Привет</h1>
<p class="info">Первый абзац</p>
<p class="info">Второй абзац</p>
<ul id="list"></ul>
```
```js
const title = document.getElementById("title");
title.textContent = "Привет, DOM! 🌳";
title.style.color = "darkblue";
title.style.backgroundColor = "lightyellow";

const firstInfo = document.querySelector(".info");     // первый
const allInfo = document.querySelectorAll(".info");    // все
allInfo.forEach(p => p.classList.add("highlight"));

// Список из массива
const hobbies = ["футбол", "шахматы", "музыка"];
const list = document.querySelector("#list");
hobbies.forEach(hobby => {
  const li = document.createElement("li");
  li.textContent = hobby;
  list.append(li);
});
```

## 🏠 Домашнее задание

- Страница «Обо мне»: в HTML только пустой `<div id="app">`, а всё содержимое (заголовок, картинку, список хобби) создать через JS из данных объекта

📅 Проверяется: **Урок 20 (пятница)**

## 📁 Материалы урока

| | |
|---|---|
| [`slides/`](slides/README.ru.md) | Слайды урока (на армянском языке) |
| [`classwork/`](classwork/README.ru.md) | Код, написанный на уроке |
| [`students/`](students/README.ru.md) | Домашние задания и работы учеников на уроке |
