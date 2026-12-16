# Урок 4 · Типы данных

[🇦🇲 Հայերեն](README.md) · 🇷🇺 Русский

Неделя 2 · Среда · 📗 Лекция

> [🏠 Главная](../../README.ru.md) · [⬅️ Урок 3](../03-practice-digital-passport/README.ru.md) · [Урок 5 ➡️](../05-operators-type-conversion/README.ru.md)

## 🎯 Цели урока

- Узнать основные типы JS: `number`, `string`, `boolean`, `undefined`, `null`
- Использовать `typeof`
- Работать с текстом (шаблонные строки и основные методы)

## 💻 Код урока

```js
let score = 95;              // number
let price = 1250.5;          // number
let userName = "Ани";        // string
let isOnline = true;         // boolean
let nickname;                // undefined
let selectedItem = null;     // null

console.log(typeof score);     // "number"
console.log(typeof userName);  // "string"
console.log(typeof isOnline);  // "boolean"

// Шаблонная строка (template literal)
let message = `Привет, ${userName}! Твои баллы: ${score}`;
console.log(message);

// Возможности строк
let word = "JavaScript";
console.log(word.length);          // 10
console.log(word[0]);              // "J"
console.log(word.toUpperCase());   // "JAVASCRIPT"
console.log(word.includes("Script")); // true
console.log("   Привет   ".trim()); // "Привет"
```

## 🏠 Домашнее задание

- Создать по одной переменной каждого типа и вывести их `typeof`
- С помощью шаблонной строки составить «визитку»: имя, возраст, хобби
- Вывести количество букв в своём имени, первую и последнюю букву

📅 Проверяется: **Урок 5 (пятница)**

## 📁 Материалы урока

| | |
|---|---|
| [`slides/`](slides/README.ru.md) | Слайды урока (на армянском языке) |
| [`classwork/`](classwork/README.ru.md) | Код, написанный на уроке |
| [`students/`](students/README.ru.md) | Домашние задания и работы учеников на уроке |
