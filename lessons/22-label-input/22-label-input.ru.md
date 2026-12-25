# Урок 22 · `label` и `input`: ввод данных

[🇦🇲 Հայերեն](22-label-input.md) · 🇷🇺 Русский

Неделя 8 · Среда · 📗 Лекция

> [🏠 Главная](../../README.ru.md) · [⬅️ Урок 21](../21-practice-buttons/21-practice-buttons.ru.md) · [Урок 23 ➡️](../23-forms-validation/23-forms-validation.ru.md)

## 🎯 Цели урока

- Понять, зачем нужен `<label>`, и знать два способа связать его с `input`
- Знать свойства `label` и `input` в JS
- Применять шаблон «input → button → результат»
- Использовать `label` и для показа динамического текста

## 💻 Код урока

*Приложение-приветствие*
```html
<label for="nameInput">Твоё имя:</label>
<input type="text" id="nameInput" placeholder="Напр.: Ани">
<button id="greetBtn" type="button">Поприветствовать</button>
<p id="result"></p>
```
```js
const nameInput = document.querySelector("#nameInput");
const greetBtn  = document.querySelector("#greetBtn");
const result    = document.querySelector("#result");

greetBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  if (name === "") {
    result.textContent = "Пожалуйста, напиши своё имя ✍️";
    return;
  }
  result.textContent = `Привет, ${name}! 👋`;
});
```

*`label`, который показывает значение ползунка*
```html
<label for="volume" id="volumeLabel">Громкость: 50%</label>
<input type="range" id="volume" min="0" max="100" value="50">
```
```js
const volume = document.querySelector("#volume");
const volumeLabel = document.querySelector("#volumeLabel");

volume.addEventListener("input", () => {
  volumeLabel.textContent = `Громкость: ${volume.value}%`;
});

console.log(volumeLabel.htmlFor);  // "volume"
console.log(volumeLabel.control);  // <input type="range" ...>
```

*Checkbox управляет кнопкой*
```html
<label>
  <input type="checkbox" id="agree"> Я согласен с правилами
</label>
<button id="submitBtn" type="button" disabled>Отправить</button>
```
```js
const agree = document.querySelector("#agree");
const submitBtn = document.querySelector("#submitBtn");

agree.addEventListener("change", () => {
  submitBtn.disabled = !agree.checked;
});
```

## 🏠 Домашнее задание

- Конвертер температуры: `label` + `input type="number"` + кнопка → результат в `label` или `span`
- `input type="color"` + `label`, который показывает код выбранного цвета (`#ff0000`)

📅 Проверяется: **Урок 23 (пятница)**

## 📁 Материалы урока

| | |
|---|---|
| [`slides/`](slides/README.ru.md) | Слайды урока (на армянском языке) |
| [`classwork/`](classwork/README.ru.md) | Код, написанный на уроке |
| [`students/`](students/README.ru.md) | Домашние задания и работы учеников на уроке |
