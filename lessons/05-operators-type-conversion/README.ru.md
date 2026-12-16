# Урок 5 · Операторы и преобразование типов

[🇦🇲 Հայերեն](README.md) · 🇷🇺 Русский

Неделя 2 · Пятница · 📗 Лекция

> [🏠 Главная](../../README.ru.md) · [⬅️ Урок 4](../04-data-types/README.ru.md) · [Урок 6 ➡️](../06-practice-mini-calculators/README.ru.md)

## 🎯 Цели урока

- Применять арифметические операторы, операторы присваивания и сравнения
- Понять разницу между `==` и `===`
- Преобразовывать типы и работать с `prompt()`
- Использовать объект `Math`

## 💻 Код урока

```js
console.log(17 % 5);    // 2
console.log(2 ** 10);   // 1024

let coins = 10;
coins += 5;   // 15
coins++;      // 16

console.log(5 == "5");   // true  😬
console.log(5 === "5");  // false ✅

console.log("5" + 3);    // "53"
console.log("5" - 3);    // 2

// prompt возвращает текст
let input = prompt("Сколько тебе лет?");
let years = Number(input);
console.log(`Через 10 лет тебе будет ${years + 10}`);

// Math
console.log(Math.round(4.6));  // 5
console.log(Math.floor(4.9));  // 4
console.log(Math.max(3, 9, 2)); // 9

// Кубик: случайное число от 1 до 6
let dice = Math.floor(Math.random() * 6) + 1;
console.log("На кубике выпало:", dice);
```

## 🏠 Домашнее задание

- Программа, которая через `prompt` просит 2 числа и выводит их сумму, разность, произведение, частное и остаток
- Генератор случайного числа от 1 до 100

📅 Проверяется: **Урок 7 (среда)**

## 📁 Материалы урока

| | |
|---|---|
| [`slides/`](slides/README.ru.md) | Слайды урока (на армянском языке) |
| [`classwork/`](classwork/README.ru.md) | Код, написанный на уроке |
| [`students/`](students/README.ru.md) | Домашние задания и работы учеников на уроке |
