# Դաս 25 · Աղյուսակներ. HTML կառուցվածքը և ստեղծումը JS-ով

🇦🇲 Հայերեն · [🇷🇺 Русский](25-tables-basics.ru.md)

Շաբաթ 9 · Չորեքշաբթի · 📗 Լեկցիա

> [🏠 Գլխավոր](../../README.md) · [⬅️ Դաս 24](../24-practice-interactive-forms/24-practice-interactive-forms.md) · [Դաս 26 ➡️](../26-interactive-table/26-interactive-table.md)

## 🎯 Դասի նպատակները

- Իմանալ աղյուսակի HTML կառուցվածքը
- Ոճավորել աղյուսակը CSS-ով
- Իմանալ աղյուսակի DOM հատկությունները և մեթոդները
- Ստեղծել աղյուսակ օբյեկտների զանգվածից՝ «render» ֆունկցիայով

## 💻 Դասի կոդը

```html
<table id="studentsTable">
  <caption>Դասարանի աշակերտները</caption>
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">Անուն</th>
      <th scope="col">Տարիք</th>
      <th scope="col">Միավոր</th>
    </tr>
  </thead>
  <tbody></tbody>
  <tfoot>
    <tr>
      <td colspan="3">Միջին միավոր</td>
      <td id="avgCell">—</td>
    </tr>
  </tfoot>
</table>
<p id="cellInfo"></p>
```
```js
const students = [
  { name: "Անի",    age: 14, score: 92 },
  { name: "Դավիթ",  age: 15, score: 67 },
  { name: "Մարիամ", age: 13, score: 85 }
];

const table = document.querySelector("#studentsTable");
const tbody = table.tBodies[0];
const avgCell = document.querySelector("#avgCell");

function renderTable(data) {
  tbody.replaceChildren(); // մաքրել հին տողերը

  data.forEach((student, index) => {
    const row = tbody.insertRow();
    row.insertCell().textContent = index + 1;
    row.insertCell().textContent = student.name;
    row.insertCell().textContent = student.age;
    row.insertCell().textContent = student.score;
  });

  const total = data.reduce((sum, s) => sum + s.score, 0);
  avgCell.textContent = data.length ? (total / data.length).toFixed(1) : "—";
}

renderTable(students);

// Որտե՞ղ սեղմեցինք
tbody.addEventListener("click", (event) => {
  const cell = event.target.closest("td");
  if (!cell) return;
  const row = cell.parentElement;
  document.querySelector("#cellInfo").textContent =
    `Տող՝ ${row.sectionRowIndex + 1}, սյունակ՝ ${cell.cellIndex + 1}, արժեք՝ ${cell.textContent}`;
});
```
```css
table { border-collapse: collapse; width: 100%; }
th, td { border: 1px solid #ddd; padding: 8px 12px; text-align: left; }
thead th { background: #4f46e5; color: white; position: sticky; top: 0; }
tbody tr:nth-child(even) { background: #f3f4f6; }
tbody tr:hover { background: #e0e7ff; }
```

> 💡 `reduce`-ը այստեղ հանդիպում է առաջին անգամ. դա «կուտակիչ» ցիկլի կարճ գրառումն է։ Նույն հաշվարկը կարող ես գրել նաև `for...of` ցիկլով։

## 🏠 Տնային աշխատանք

- Դասացուցակ. զանգված՝ `[{ day, lesson1, lesson2, lesson3 }]` → աղյուսակ. այսօրվա օրվա տողը ընդգծել (`new Date().getDay()`)

📅 Ստուգվում է՝ **Դաս 26 (Ուրբաթ)**

## 📁 Դասի նյութերը

| | |
|---|---|
| [`slides/`](slides/) | Դասի սլայդները |
| [`classwork/`](classwork/) | Դասին գրված կոդը |
| [`students/`](students/) | Աշակերտների տնային և դասարանական աշխատանքները |
