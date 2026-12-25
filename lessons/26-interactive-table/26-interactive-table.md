# Դաս 26 · Ինտերակտիվ աղյուսակ. ավելացում, ջնջում, տեսակավորում, որոնում

🇦🇲 Հայերեն · [🇷🇺 Русский](26-interactive-table.ru.md)

Շաբաթ 9 · Ուրբաթ · 📗 Լեկցիա

> [🏠 Գլխավոր](../../README.md) · [⬅️ Դաս 25](../25-tables-basics/25-tables-basics.md) · [Դաս 27 ➡️](../27-practice-gradebook/27-practice-gradebook.md)

## 🎯 Դասի նպատակները

- Ավելացնել տողեր ձևից (`label` + `input` + `button`)
- Ջնջել տողեր՝ յուրաքանչյուր տողում ստեղծված կոճակով (event delegation)
- Տեսակավորել և զտել տվյալները
- Պահպանել տվյալները `localStorage`-ում

## 💻 Դասի կոդը

```html
<form id="addForm">
  <label for="nameField">Անուն</label>
  <input id="nameField" required>
  <label for="scoreField">Միավոր</label>
  <input id="scoreField" type="number" min="0" max="100" required>
  <button type="submit">➕ Ավելացնել</button>
</form>

<label for="search">🔍 Որոնում՝</label>
<input id="search" type="search" placeholder="Անուն...">

<table id="table">
  <thead>
    <tr>
      <th data-sort="name">Անուն</th>
      <th data-sort="score">Միավոր</th>
      <th>Գործողություն</th>
    </tr>
  </thead>
  <tbody></tbody>
</table>
<label id="countLabel">Ընդամենը՝ 0</label>
```
```js
let students = loadData();
let sortKey = null;
let sortAsc = true;

const tbody = document.querySelector("#table tbody");
const form = document.querySelector("#addForm");
const searchInput = document.querySelector("#search");
const countLabel = document.querySelector("#countLabel");

// --- Պահպանում ---
function saveData() {
  localStorage.setItem("students", JSON.stringify(students));
}
function loadData() {
  const saved = localStorage.getItem("students");
  return saved ? JSON.parse(saved) : [];
}

// --- Render ---
function render() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = students.filter(s => s.name.toLowerCase().includes(query));

  if (sortKey) {
    visible.sort((a, b) => {
      const result = sortKey === "name"
        ? a.name.localeCompare(b.name, "hy")
        : a.score - b.score;
      return sortAsc ? result : -result;
    });
  }

  tbody.replaceChildren();
  visible.forEach(student => {
    const row = tbody.insertRow();
    row.insertCell().textContent = student.name;

    const scoreCell = row.insertCell();
    scoreCell.textContent = student.score;
    if (student.score < 50) scoreCell.classList.add("low");
    if (student.score >= 90) scoreCell.classList.add("high");

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️ Ջնջել";
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.dataset.id = student.id;
    row.insertCell().append(deleteBtn);
  });

  countLabel.textContent = `Ընդամենը՝ ${visible.length}`;
}

// --- Ավելացում ---
form.addEventListener("submit", (event) => {
  event.preventDefault();
  students.push({
    id: Date.now(),
    name: form.nameField.value.trim(),
    score: Number(form.scoreField.value)
  });
  saveData();
  render();
  form.reset();
  form.nameField.focus();
});

// --- Ջնջում (event delegation) ---
tbody.addEventListener("click", (event) => {
  const btn = event.target.closest(".delete-btn");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  students = students.filter(s => s.id !== id);
  saveData();
  render();
});

// --- Տեսակավորում ---
document.querySelectorAll("th[data-sort]").forEach(th => {
  th.addEventListener("click", () => {
    const key = th.dataset.sort;
    sortAsc = sortKey === key ? !sortAsc : true;
    sortKey = key;
    render();
  });
});

// --- Որոնում ---
searchInput.addEventListener("input", render);

render();
```

## 🏠 Տնային աշխատանք

- Վերջնական կոդին ավելացնել ▲▼ նշաններ այն `th`-ում, որով տեսակավորված է աղյուսակը
- «Ջնջել բոլորը» կոճակ՝ `confirm()` հաստատմամբ

📅 Ստուգվում է՝ **Դաս 28 (Չորեքշաբթի)**

## 📁 Դասի նյութերը

| | |
|---|---|
| [`slides/`](slides/) | Դասի սլայդները |
| [`classwork/`](classwork/) | Դասին գրված կոդը |
| [`students/`](students/) | Աշակերտների տնային և դասարանական աշխատանքները |
