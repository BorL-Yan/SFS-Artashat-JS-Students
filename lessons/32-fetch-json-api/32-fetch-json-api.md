# Դաս 32 · Ինտերնետից տվյալներ. `fetch`, JSON, API, և ինչպես են աշխատում AI հավելվածները

🇦🇲 Հայերեն · [🇷🇺 Русский](32-fetch-json-api.ru.md)

Շաբաթ 11 · Ուրբաթ · 📗 Լեկցիա

> [🏠 Գլխավոր](../../README.md) · [⬅️ Դաս 31](../31-ai-in-editor-debugging/31-ai-in-editor-debugging.md) · [Դաս 33 ➡️](../33-practice-final-project-start/33-practice-final-project-start.md)

## 🎯 Դասի նպատակները

- Հասկանալ, թե ինչ է API-ն
- Հասկանալ ասինխրոնության հիմունքները (`async` / `await`)
- Ստանալ տվյալներ `fetch`-ով և ցույց տալ դրանք աղյուսակում
- Հասկանալ, թե ինչպես են հավելվածները «խոսում» AI-ի հետ, և ինչու են API key-երը գաղտնի

## 💻 Դասի կոդը

```html
<button id="loadBtn" type="button">📥 Բեռնել օգտատերերին</button>
<label id="status">Սեղմիր կոճակը</label>

<table id="usersTable">
  <thead>
    <tr><th>Անուն</th><th>Email</th><th>Քաղաք</th></tr>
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
  statusLabel.textContent = "Բեռնվում է... ⏳";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) throw new Error("Սերվերի սխալ");
    const users = await response.json();

    tbody.replaceChildren();
    users.forEach(user => {
      const row = tbody.insertRow();
      row.insertCell().textContent = user.name;
      row.insertCell().textContent = user.email;
      row.insertCell().textContent = user.address.city;
    });

    statusLabel.textContent = `Բեռնվեց ${users.length} օգտատեր ✅`;
  } catch (error) {
    statusLabel.textContent = `Սխալ՝ ${error.message} ❌`;
  } finally {
    loadBtn.disabled = false;
  }
});
```

## 🏠 Տնային աշխատանք

- Վերցնել մեկ այլ հանրային API (ուսուցչի ցուցակից) և տվյալները ցույց տալ աղյուսակում՝ բեռնման վիճակով

📅 Ստուգվում է՝ **Դաս 34 (Չորեքշաբթի)**

## 📁 Դասի նյութերը

| | |
|---|---|
| [`slides/`](slides/) | Դասի սլայդները |
| [`classwork/`](classwork/) | Դասին գրված կոդը |
| [`students/`](students/) | Աշակերտների տնային և դասարանական աշխատանքները |
