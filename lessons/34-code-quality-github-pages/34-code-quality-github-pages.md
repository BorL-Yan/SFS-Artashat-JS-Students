# Դաս 34 · Կոդի որակ և նախագծի հրապարակում (GitHub Pages)

🇦🇲 Հայերեն · [🇷🇺 Русский](34-code-quality-github-pages.ru.md)

Շաբաթ 12 · Չորեքշաբթի · 📗 Լեկցիա

> [🏠 Գլխավոր](../../README.md) · [⬅️ Դաս 33](../33-practice-final-project-start/33-practice-final-project-start.md) · [Դաս 35 ➡️](../35-course-review/35-course-review.md)

## 🎯 Դասի նպատակները

- Գրել մաքուր և ընթեռնելի կոդ
- Թեստավորել հավելվածը ձեռքով
- Հրապարակել նախագիծը ինտերնետում

## 💻 Դասի կոդը

**Մինչև / հետո**
```js
// ❌ Մինչև
function f(a) {
  let x = 0;
  for (let i = 0; i < a.length; i++) { x = x + a[i].s; }
  document.getElementById("r").innerHTML = x / a.length;
}

// ✅ Հետո
function calculateAverage(students) {
  if (students.length === 0) return 0;
  const total = students.reduce((sum, student) => sum + student.score, 0);
  return total / students.length;
}

function showAverage(students) {
  const resultEl = document.querySelector("#averageResult");
  resultEl.textContent = calculateAverage(students).toFixed(1);
}
```

## 🏠 Տնային աշխատանք

- Ավարտել նախագիծը, պատրաստել 5 րոպեանոց ներկայացում

📅 Ստուգվում է՝ **Դաս 36 (Շաբաթ օր)**

## 📁 Դասի նյութերը

| | |
|---|---|
| [`slides/`](slides/) | Դասի սլայդները |
| [`classwork/`](classwork/) | Դասին գրված կոդը |
| [`students/`](students/) | Աշակերտների տնային և դասարանական աշխատանքները |
