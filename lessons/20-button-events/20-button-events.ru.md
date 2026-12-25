# Урок 20 · Кнопки (`button`) и события (events)

[🇦🇲 Հայերեն](20-button-events.md) · 🇷🇺 Русский

Неделя 7 · Пятница · 📗 Лекция

> [🏠 Главная](../../README.ru.md) · [⬅️ Урок 19](../19-dom-intro/19-dom-intro.ru.md) · [Урок 21 ➡️](../21-practice-buttons/21-practice-buttons.ru.md)

## 🎯 Цели урока

- Знать атрибуты элемента `<button>` и его свойства в JS
- Обрабатывать события с помощью `addEventListener`
- Работать с объектом `event` и атрибутами `data-*`
- Управлять состоянием кнопки (`disabled`)

## 💻 Код урока

*Счётчик*
```html
<h2 id="count">0</h2>
<button id="minusBtn" type="button">−</button>
<button id="resetBtn" type="button">Сбросить</button>
<button id="plusBtn"  type="button">+</button>
```
```js
const countEl  = document.querySelector("#count");
const minusBtn = document.querySelector("#minusBtn");
const resetBtn = document.querySelector("#resetBtn");
const plusBtn  = document.querySelector("#plusBtn");

let count = 0;

function render() {
  countEl.textContent = count;
  if (count > 0) countEl.style.color = "green";
  else if (count < 0) countEl.style.color = "red";
  else countEl.style.color = "black";

  minusBtn.disabled = count <= -10;   // ограничение
  plusBtn.disabled  = count >= 10;
}

plusBtn.addEventListener("click", () => { count++; render(); });
minusBtn.addEventListener("click", () => { count--; render(); });
resetBtn.addEventListener("click", () => { count = 0; render(); });
```

*Несколько кнопок с атрибутами `data-*`*
```html
<button class="color-btn" data-color="tomato">Красный</button>
<button class="color-btn" data-color="mediumseagreen">Зелёный</button>
<button class="color-btn" data-color="royalblue">Синий</button>
```
```js
document.querySelectorAll(".color-btn").forEach(btn => {
  btn.addEventListener("click", (event) => {
    document.body.style.backgroundColor = event.target.dataset.color;
  });
});
```

*Оформление кнопки*
```css
button {
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  background: #4f46e5;
  color: white;
  cursor: pointer;
}
button:hover    { background: #4338ca; }
button:active   { transform: scale(0.95); }
button:disabled { background: #9ca3af; cursor: not-allowed; }
```

## 🏠 Домашнее задание

- Кнопка «Like» ❤️: при нажатии меняются цвет и текст («Нравится» ↔ «Понравилось»), а рядом считается количество нажатий

📅 Проверяется: **Урок 22 (среда)**

## 📁 Материалы урока

| | |
|---|---|
| [`slides/`](slides/README.ru.md) | Слайды урока (на армянском языке) |
| [`classwork/`](classwork/README.ru.md) | Код, написанный на уроке |
| [`students/`](students/README.ru.md) | Домашние задания и работы учеников на уроке |
