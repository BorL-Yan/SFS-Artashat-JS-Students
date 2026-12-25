# Урок 32 · Данные из интернета: `fetch`, JSON, API и как работают AI-приложения

[🇦🇲 Հայերեն](32-fetch-json-api.md) · 🇷🇺 Русский

Неделя 11 · Пятница · 📗 Лекция

> [🏠 Главная](../../README.ru.md) · [⬅️ Урок 31](../31-ai-in-editor-debugging/31-ai-in-editor-debugging.ru.md) · [Урок 33 ➡️](../33-practice-final-project-start/33-practice-final-project-start.ru.md)

## 🎯 Цели урока

- Понять, что такое API
- Понять основы асинхронности (`async` / `await`)
- Получать данные с помощью `fetch` и показывать их в таблице
- Понять, как приложения «разговаривают» с AI и почему API-ключи секретны

## 💻 Код урока

```html
<button id="loadBtn" type="button">📥 Загрузить пользователей</button>
<label id="status">Нажми кнопку</label>

<table id="usersTable">
  <thead>
    <tr><th>Имя</th><th>Email</th><th>Город</th></tr>
  </thead>
  <tbody></tbody>
</table>
```
```js
const loadBtn = document.querySelector("#loadBtn");
const statusLabel = document.querySelector("#status");
const tbody = document.querySelector("#usersTable tbody");

loadBtn.addEventListener("click", async () => {
  loadBtn.disabled = true;
  statusLabel.textContent = "Загрузка... ⏳";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) throw new Error("Ошибка сервера");
    const users = await response.json();

    tbody.replaceChildren();
    users.forEach(user => {
      const row = tbody.insertRow();
      row.insertCell().textContent = user.name;
      row.insertCell().textContent = user.email;
      row.insertCell().textContent = user.address.city;
    });

    statusLabel.textContent = `Загружено пользователей: ${users.length} ✅`;
  } catch (error) {
    statusLabel.textContent = `Ошибка: ${error.message} ❌`;
  } finally {
    loadBtn.disabled = false;
  }
});
```

## 🏠 Домашнее задание

- Взять другой публичный API (из списка учителя) и показать данные в таблице с состоянием загрузки

📅 Проверяется: **Урок 34 (среда)**

## 📁 Материалы урока

| | |
|---|---|
| [`slides/`](slides/README.ru.md) | Слайды урока (на армянском языке) |
| [`classwork/`](classwork/README.ru.md) | Код, написанный на уроке |
| [`students/`](students/README.ru.md) | Домашние задания и работы учеников на уроке |
