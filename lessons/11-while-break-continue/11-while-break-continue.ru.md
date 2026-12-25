# Урок 11 · `while`, `do...while`, `break`, `continue`

[🇦🇲 Հայերեն](11-while-break-continue.md) · 🇷🇺 Русский

Неделя 4 · Пятница · 📗 Лекция

> [🏠 Главная](../../README.ru.md) · [⬅️ Урок 10](../10-for-loop/10-for-loop.ru.md) · [Урок 12 ➡️](../12-practice-loops-challenge/12-practice-loops-challenge.ru.md)

## 🎯 Цели урока

- Использовать `while`, когда количество повторений заранее неизвестно
- Управлять циклом с помощью `break` и `continue`
- Избегать бесконечных циклов

## 💻 Код урока

```js
// while
let money = 10;
let months = 0;
while (money < 1000) {
  money *= 2;
  months++;
}
console.log(`Через ${months} мес. у тебя будет ${money} драмов`);

// continue: пропустить числа, кратные 3
for (let i = 1; i <= 10; i++) {
  if (i % 3 === 0) continue;
  console.log(i);
}

// «Угадай число»
const secret = Math.floor(Math.random() * 10) + 1;
let attempts = 0;

while (true) {
  const input = prompt("Угадай число от 1 до 10");
  if (input === null) break;          // нажал «Cancel»
  const guess = Number(input);
  attempts++;

  if (guess === secret) {
    alert(`Верно! 🎉 Количество попыток: ${attempts}`);
    break;
  } else if (guess > secret) {
    alert("Меньше ⬇️");
  } else {
    alert("Больше ⬆️");
  }
}
```

## 🏠 Домашнее задание

- С помощью `do...while` просить число, пока пользователь не введёт число от 1 до 10
- Найти первое число, которое делится и на 7, и на 13 (с помощью `break`)

📅 Проверяется: **Урок 13 (среда)**

## 📁 Материалы урока

| | |
|---|---|
| [`slides/`](slides/README.ru.md) | Слайды урока (на армянском языке) |
| [`classwork/`](classwork/README.ru.md) | Код, написанный на уроке |
| [`students/`](students/README.ru.md) | Домашние задания и работы учеников на уроке |
