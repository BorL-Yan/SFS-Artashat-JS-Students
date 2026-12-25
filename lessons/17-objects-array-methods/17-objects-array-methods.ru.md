# Урок 17 · Объекты и методы массивов

[🇦🇲 Հայերեն](17-objects-array-methods.md) · 🇷🇺 Русский

Неделя 6 · Пятница · 📗 Лекция

> [🏠 Главная](../../README.ru.md) · [⬅️ Урок 16](../16-arrays/16-arrays.ru.md) · [Урок 18 ➡️](../18-practice-midterm-data/18-practice-midterm-data.ru.md)

## 🎯 Цели урока

- Создавать объекты, читать и менять их свойства
- Работать с **массивом объектов** (это данные для будущих таблиц)
- Применять `map`, `filter`, `find`

## 💻 Код урока

```js
const student = {
  name: "Ани",
  age: 14,
  score: 92,
  hobbies: ["шахматы", "рисование"],
  introduce() {
    console.log(`Меня зовут ${this.name}`);
  }
};

console.log(student.name);       // "Ани"
console.log(student["age"]);     // 14
student.city = "Гюмри";          // добавить
student.score = 95;              // изменить
student.introduce();

// Массив объектов
const students = [
  { name: "Ани",    age: 14, score: 92 },
  { name: "Давид",  age: 15, score: 67 },
  { name: "Мариам", age: 13, score: 85 },
  { name: "Тигран", age: 16, score: 45 }
];

// map — только имена
const names = students.map(s => s.name);
console.log(names); // ["Ани", "Давид", "Мариам", "Тигран"]

// filter — те, у кого 50 баллов и больше
const passed = students.filter(s => s.score >= 50);

// find — найти по имени
const found = students.find(s => s.name === "Мариам");
console.log(found.score); // 85

// Цепочка
const topNames = students
  .filter(s => s.score >= 80)
  .map(s => s.name.toUpperCase());

// Таблица в консоли
console.table(students);
```

## 🏠 Домашнее задание

- Массив объектов из 5 книг (`title`, `author`, `year`, `pages`): вывести книги, написанные после 2000 года, и найти самую толстую книгу
- Показать результат с помощью `console.table`

📅 Проверяется: **Урок 19 (среда)**

## 📁 Материалы урока

| | |
|---|---|
| [`slides/`](slides/README.ru.md) | Слайды урока (на армянском языке) |
| [`classwork/`](classwork/README.ru.md) | Код, написанный на уроке |
| [`students/`](students/README.ru.md) | Домашние задания и работы учеников на уроке |
