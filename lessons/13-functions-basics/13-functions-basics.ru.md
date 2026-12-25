# Урок 13 · Функции: основы

[🇦🇲 Հայերեն](13-functions-basics.md) · 🇷🇺 Русский

Неделя 5 · Среда · 📗 Лекция

> [🏠 Главная](../../README.ru.md) · [⬅️ Урок 12](../12-practice-loops-challenge/12-practice-loops-challenge.ru.md) · [Урок 14 ➡️](../14-arrow-scope-callback/14-arrow-scope-callback.ru.md)

## 🎯 Цели урока

- Понять, зачем нужны функции (DRY — «Не повторяйся»)
- Объявлять и вызывать функцию
- Работать с параметрами и `return`

## 💻 Код урока

```js
// Объявление
function sayHello() {
  console.log("Привет! 👋");
}
sayHello(); // вызов

// С параметром
function greet(name) {
  console.log(`Привет, ${name}!`);
}
greet("Ани");
greet("Давид");

// return
function square(number) {
  return number * number;
}
let result = square(7);
console.log(result); // 49

// Функция, возвращающая boolean
function isEven(number) {
  return number % 2 === 0;
}
console.log(isEven(4)); // true

// Параметр по умолчанию
function welcome(name = "Гость") {
  return `Добро пожаловать, ${name}`;
}
console.log(welcome());       // "Добро пожаловать, Гость"
console.log(welcome("Мари")); // "Добро пожаловать, Мари"
```

## 🏠 Домашнее задание

- Функция `rectangleArea(width, height)`
- Функция `celsiusToFahrenheit(c)`
- Переписать 2 задания прошлых недель с помощью функций

📅 Проверяется: **Урок 14 (пятница)**

## 📁 Материалы урока

| | |
|---|---|
| [`slides/`](slides/README.ru.md) | Слайды урока (на армянском языке) |
| [`classwork/`](classwork/README.ru.md) | Код, написанный на уроке |
| [`students/`](students/README.ru.md) | Домашние задания и работы учеников на уроке |
