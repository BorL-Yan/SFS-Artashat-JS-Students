# Урок 16 · Массивы (Arrays)

[🇦🇲 Հայերեն](16-arrays.md) · 🇷🇺 Русский

Неделя 6 · Среда · 📗 Лекция

> [🏠 Главная](../../README.ru.md) · [⬅️ Урок 15](../15-practice-function-factory/15-practice-function-factory.ru.md) · [Урок 17 ➡️](../17-objects-array-methods/17-objects-array-methods.ru.md)

## 🎯 Цели урока

- Создавать массив и обращаться к элементам по индексу
- Добавлять и удалять элементы
- Перебирать массив с помощью циклов и `forEach`

## 💻 Код урока

```js
const fruits = ["яблоко", "груша", "гранат"];

console.log(fruits[0]);                  // "яблоко"
console.log(fruits.length);              // 3
console.log(fruits[fruits.length - 1]);  // "гранат"

fruits.push("абрикос");   // добавить в конец
fruits.unshift("вишня");  // добавить в начало
fruits.pop();             // удалить последний
console.log(fruits.includes("груша")); // true

// for...of
for (const fruit of fruits) {
  console.log(fruit);
}

// forEach
fruits.forEach((fruit, index) => {
  console.log(`${index + 1}. ${fruit}`);
});

// Средняя оценка
const scores = [8, 9, 6, 10, 7];
let total = 0;
for (const score of scores) {
  total += score;
}
console.log("Среднее:", total / scores.length); // 8
```

## 🏠 Домашнее задание

- Массив из 7 любимых фильмов/игр: вывести нумерованный список
- Функция `findMax(numbers)` — самое большое число в массиве
- Список покупок: добавить, удалить, проверить, есть ли в нём «хлеб»

📅 Проверяется: **Урок 17 (пятница)**

## 📁 Материалы урока

| | |
|---|---|
| [`slides/`](slides/README.ru.md) | Слайды урока (на армянском языке) |
| [`classwork/`](classwork/README.ru.md) | Код, написанный на уроке |
| [`students/`](students/README.ru.md) | Домашние задания и работы учеников на уроке |
