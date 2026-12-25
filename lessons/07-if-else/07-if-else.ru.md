# Урок 7 · Условный оператор `if` / `else`

[🇦🇲 Հայերեն](07-if-else.md) · 🇷🇺 Русский

Неделя 3 · Среда · 📗 Лекция

> [🏠 Главная](../../README.ru.md) · [⬅️ Урок 6](../06-practice-mini-calculators/06-practice-mini-calculators.ru.md) · [Урок 8 ➡️](../08-logical-operators-switch/08-logical-operators-switch.ru.md)

## 🎯 Цели урока

- Принимать решения в программе с помощью `if`, `else if`, `else`
- Понять truthy- и falsy-значения
- Использовать тернарный (ternary) оператор

## 💻 Код урока

```js
let temperature = 25;

if (temperature > 30) {
  console.log("Очень жарко 🥵");
} else if (temperature > 15) {
  console.log("Приятная погода 😊");
} else {
  console.log("Холодно 🥶");
}

// Оценка
let score = Number(prompt("Введи баллы (0–100)"));

if (score >= 90) {
  console.log("Отлично 🏆");
} else if (score >= 70) {
  console.log("Хорошо 👍");
} else if (score >= 50) {
  console.log("Удовлетворительно 🙂");
} else {
  console.log("Неудовлетворительно: попробуй ещё раз 💪");
}

// Ternary
let age = 15;
let status = age >= 18 ? "взрослый" : "несовершеннолетний";
console.log(status);
```

## 🏠 Домашнее задание

- Проверка числа на чётность/нечётность
- Возрастное ограничение фильма: возраст → «Тебе можно смотреть фильмы 12+ / 16+ / 18+»
- Сравнение двух чисел: какое больше или они равны?

📅 Проверяется: **Урок 8 (пятница)**

## 📁 Материалы урока

| | |
|---|---|
| [`slides/`](slides/README.ru.md) | Слайды урока (на армянском языке) |
| [`classwork/`](classwork/README.ru.md) | Код, написанный на уроке |
| [`students/`](students/README.ru.md) | Домашние задания и работы учеников на уроке |
