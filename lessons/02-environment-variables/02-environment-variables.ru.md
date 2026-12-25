# Урок 2 · Рабочая среда и переменные

[🇦🇲 Հայերեն](02-environment-variables.md) · 🇷🇺 Русский

Неделя 1 · Пятница · 📗 Лекция

> [🏠 Главная](../../README.ru.md) · [⬅️ Урок 1](../01-what-is-programming/01-what-is-programming.ru.md) · [Урок 3 ➡️](../03-practice-digital-passport/03-practice-digital-passport.ru.md)

## 🎯 Цели урока

- Настроить VS Code и создать папку первого проекта
- Подключить JS-файл к HTML-странице
- Понять, что такое переменная, и знать разницу между `let` и `const`

## 💻 Код урока

`index.html`
```html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <title>Моя первая JS-страница</title>
</head>
<body>
  <h1>Привет, JavaScript!</h1>
  <script src="script.js"></script>
</body>
</html>
```

`script.js`
```js
// Это комментарий: компьютер его не читает
let firstName = "Арам";
let age = 14;
const birthYear = 2012;

console.log(firstName);
console.log("Возраст:", age);

age = 15;            // ✅ let можно менять
// birthYear = 2011; // ❌ Ошибка: const не меняется
```

## 🏠 Домашнее задание

- Создать проект `about-me` с 5 переменными (имя, возраст, город, любимый предмет, хобби) и вывести их в консоль
- Подумать: как поменять местами значения двух переменных? (подсказка: третья «коробка-помощник»)

📅 Проверяется: **Урок 4 (среда)**

## 📁 Материалы урока

| | |
|---|---|
| [`slides/lesson-02.pdf`](slides/lesson-02.pdf) | Слайды урока (на армянском языке) |
| [`classwork/`](classwork/README.ru.md) | Код, написанный на уроке |
| [`students/`](students/README.ru.md) | Домашние задания и работы учеников на уроке |
