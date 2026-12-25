# Урок 23 · Формы (`form`), события и валидация

[🇦🇲 Հայերեն](23-forms-validation.md) · 🇷🇺 Русский

Неделя 8 · Пятница · 📗 Лекция

> [🏠 Главная](../../README.ru.md) · [⬅️ Урок 22](../22-label-input/22-label-input.ru.md) · [Урок 24 ➡️](../24-practice-interactive-forms/24-practice-interactive-forms.ru.md)

## 🎯 Цели урока

- Работать с элементом `<form>` и событием `submit`
- Проверять введённые данные (валидация в HTML и JS)
- Показывать сообщения об ошибках рядом с `label`
- Работать с элементами `radio`, `checkbox` и `select`

## 💻 Код урока

**Форма регистрации**
```html
<form id="regForm" novalidate>
  <label for="userName">Имя</label>
  <input id="userName" type="text">
  <small class="error-text" id="nameError"></small>

  <label for="userAge">Возраст</label>
  <input id="userAge" type="number">
  <small class="error-text" id="ageError"></small>

  <p>Формат занятий</p>
  <label><input type="radio" name="format" value="online" checked> Онлайн</label>
  <label><input type="radio" name="format" value="offline"> В классе</label>

  <button type="submit">Зарегистрироваться</button>
</form>
<p id="successMsg"></p>
```
```js
const form = document.querySelector("#regForm");
const userName = document.querySelector("#userName");
const userAge = document.querySelector("#userAge");
const nameError = document.querySelector("#nameError");
const ageError = document.querySelector("#ageError");
const successMsg = document.querySelector("#successMsg");

function showError(input, errorEl, message) {
  errorEl.textContent = message;
  input.classList.toggle("error", message !== "");
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // не перезагружать страницу
  let isValid = true;

  if (userName.value.trim().length < 2) {
    showError(userName, nameError, "Имя должно быть не короче 2 букв");
    isValid = false;
  } else {
    showError(userName, nameError, "");
  }

  const age = Number(userAge.value);
  if (age < 10 || age > 18) {
    showError(userAge, ageError, "Возраст должен быть от 10 до 18");
    isValid = false;
  } else {
    showError(userAge, ageError, "");
  }

  if (isValid) {
    const format = document.querySelector('input[name="format"]:checked').value;
    successMsg.textContent = `✅ ${userName.value}, ты зарегистрирован(а) (${format})`;
    form.reset();
  }
});
```
```css
.error      { border: 2px solid crimson; }
.error-text { color: crimson; display: block; }
```

## 🏠 Домашнее задание

- Форма входа (email + пароль): сообщения об ошибках, checkbox «Показать пароль»

📅 Проверяется: **Урок 25 (среда)**

## 📁 Материалы урока

| | |
|---|---|
| [`slides/`](slides/README.ru.md) | Слайды урока (на армянском языке) |
| [`classwork/`](classwork/README.ru.md) | Код, написанный на уроке |
| [`students/`](students/README.ru.md) | Домашние задания и работы учеников на уроке |
