# Урок 14 · Стрелочные функции, область видимости (scope), callback

[🇦🇲 Հայերեն](14-arrow-scope-callback.md) · 🇷🇺 Русский

Неделя 5 · Пятница · 📗 Лекция

> [🏠 Главная](../../README.ru.md) · [⬅️ Урок 13](../13-functions-basics/13-functions-basics.ru.md) · [Урок 15 ➡️](../15-practice-function-factory/15-practice-function-factory.ru.md)

## 🎯 Цели урока

- Писать function expression и стрелочные (arrow) функции
- Понять scope (глобальная, локальная, блочная область видимости)
- Познакомиться с callback — функцией как аргументом (подготовка к событиям)

## 💻 Код урока

```js
// Function expression
const multiply = function (a, b) {
  return a * b;
};

// Arrow
const add = (a, b) => a + b;
const double = n => n * 2;
const sayHi = () => console.log("Привет!");

// Scope
let globalMessage = "Меня видно везде";
function showScope() {
  let localMessage = "Меня видно только внутри функции";
  console.log(globalMessage); // ✅
  console.log(localMessage);  // ✅
}
showScope();
// console.log(localMessage); // ❌ ReferenceError

// Callback
function doTwice(action) {
  action();
  action();
}
doTwice(() => console.log("Хлоп 👏"));

// setTimeout и setInterval
setTimeout(() => console.log("Прошло 3 секунды ⏰"), 3000);

let counter = 5;
const timerId = setInterval(() => {
  console.log(counter);
  counter--;
  if (counter < 0) {
    clearInterval(timerId);
    console.log("Конец!");
  }
}, 1000);
```

## 🏠 Домашнее задание

- Переписать функции с прошлого урока в стрелочном виде
- Таймер на `setInterval`, который каждую секунду выводит «Прошло N секунд» и останавливается на 10

📅 Проверяется: **Урок 16 (среда)**

## 📁 Материалы урока

| | |
|---|---|
| [`slides/`](slides/README.ru.md) | Слайды урока (на армянском языке) |
| [`classwork/`](classwork/README.ru.md) | Код, написанный на уроке |
| [`students/`](students/README.ru.md) | Домашние задания и работы учеников на уроке |
