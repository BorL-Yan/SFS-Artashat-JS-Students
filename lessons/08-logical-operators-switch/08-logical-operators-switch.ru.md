# Урок 8 · Логические операторы и `switch`

[🇦🇲 Հայերեն](08-logical-operators-switch.md) · 🇷🇺 Русский

Неделя 3 · Пятница · 📗 Лекция

> [🏠 Главная](../../README.ru.md) · [⬅️ Урок 7](../07-if-else/07-if-else.ru.md) · [Урок 9 ➡️](../09-practice-decisions/09-practice-decisions.ru.md)

## 🎯 Цели урока

- Объединять условия с помощью операторов `&&`, `||`, `!`
- Использовать конструкцию `switch`
- Выбирать, когда нужен `if`, а когда `switch`

## 💻 Код урока

```js
let age = 14;
let hasPermission = true;

if (age >= 13 && hasPermission) {
  console.log("Можешь зарегистрироваться ✅");
}

let day = "суббота";
if (day === "суббота" || day === "воскресенье") {
  console.log("Выходной день 🎉");
}

// switch
let dayNumber = 3;
switch (dayNumber) {
  case 1:
    console.log("Понедельник");
    break;
  case 2:
    console.log("Вторник");
    break;
  case 3:
    console.log("Среда");
    break;
  case 6:
  case 7:
    console.log("Выходной");
    break;
  default:
    console.log("Другой день");
}
```

## 🏠 Домашнее задание

- «Вход»: если логин **и** пароль верные — «Добро пожаловать», иначе — «Неверные данные»
- Калькулятор на `switch`: число1, действие (`+ - * /`), число2

📅 Проверяется: **Урок 10 (среда)**

## 📁 Материалы урока

| | |
|---|---|
| [`slides/`](slides/README.ru.md) | Слайды урока (на армянском языке) |
| [`classwork/`](classwork/README.ru.md) | Код, написанный на уроке |
| [`students/`](students/README.ru.md) | Домашние задания и работы учеников на уроке |
