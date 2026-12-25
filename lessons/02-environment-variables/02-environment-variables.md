# Դաս 2 · Աշխատանքային միջավայր և փոփոխականներ

🇦🇲 Հայերեն · [🇷🇺 Русский](02-environment-variables.ru.md)

Շաբաթ 1 · Ուրբաթ · 📗 Լեկցիա

> [🏠 Գլխավոր](../../README.md) · [⬅️ Դաս 1](../01-what-is-programming/01-what-is-programming.md) · [Դաս 3 ➡️](../03-practice-digital-passport/03-practice-digital-passport.md)

## 🎯 Դասի նպատակները

- Կարգավորել VS Code-ը և ստեղծել առաջին նախագծի թղթապանակը
- Միացնել JS ֆայլը HTML էջին
- Հասկանալ, թե ինչ է փոփոխականը, և իմանալ `let`-ի և `const`-ի տարբերությունը

## 💻 Դասի կոդը

`index.html`
```html
<!DOCTYPE html>
<html lang="hy">
<head>
  <meta charset="UTF-8">
  <title>Իմ առաջին JS էջը</title>
</head>
<body>
  <h1>Բարև, JavaScript!</h1>
  <script src="script.js"></script>
</body>
</html>
```

`script.js`
```js
// Սա մեկնաբանություն է. համակարգիչը այն չի կարդում
let firstName = "Արամ";
let age = 14;
const birthYear = 2012;

console.log(firstName);
console.log("Տարիքը՝", age);

age = 15;            // ✅ let-ը կարելի է փոխել
// birthYear = 2011; // ❌ Սխալ. const-ը չի փոխվում
```

## 🏠 Տնային աշխատանք

- Ստեղծել `about-me` նախագիծ՝ 5 փոփոխականով (անուն, տարիք, քաղաք, սիրելի առարկա, հոբբի) և տպել դրանք կոնսոլում
- Մտածել՝ ինչպե՞ս փոխանակել երկու փոփոխականի արժեքները (հուշում՝ երրորդ «օգնական» տուփ)

📅 Ստուգվում է՝ **Դաս 4 (Չորեքշաբթի)**

## 📁 Դասի նյութերը

| | |
|---|---|
| [`slides/lesson-02.pdf`](slides/lesson-02.pdf) | Դասի սլայդները |
| [`classwork/`](classwork/) | Դասին գրված կոդը |
| [`students/`](students/) | Աշակերտների տնային և դասարանական աշխատանքները |
