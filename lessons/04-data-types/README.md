# Դաս 4 · Տվյալների տիպեր

🇦🇲 Հայերեն · [🇷🇺 Русский](README.ru.md)

Շաբաթ 2 · Չորեքշաբթի · 📗 Լեկցիա

> [🏠 Գլխավոր](../../README.md) · [⬅️ Դաս 3](../03-practice-digital-passport/) · [Դաս 5 ➡️](../05-operators-type-conversion/)

## 🎯 Դասի նպատակները

- Ճանաչել JS-ի հիմնական տիպերը՝ `number`, `string`, `boolean`, `undefined`, `null`
- Օգտագործել `typeof`-ը
- Աշխատել տեքստի հետ (template literals և հիմնական մեթոդներ)

## 💻 Դասի կոդը

```js
let score = 95;              // number
let price = 1250.5;          // number
let userName = "Անի";        // string
let isOnline = true;         // boolean
let nickname;                // undefined
let selectedItem = null;     // null

console.log(typeof score);     // "number"
console.log(typeof userName);  // "string"
console.log(typeof isOnline);  // "boolean"

// Template literal
let message = `Բարև, ${userName}! Քո միավորը՝ ${score}`;
console.log(message);

// Տեքստի հնարավորությունները
let word = "JavaScript";
console.log(word.length);          // 10
console.log(word[0]);              // "J"
console.log(word.toUpperCase());   // "JAVASCRIPT"
console.log(word.includes("Script")); // true
console.log("   Բարև   ".trim());  // "Բարև"
```

## 🏠 Տնային աշխատանք

- Ստեղծել ամեն տիպի մեկական փոփոխական և տպել դրանց `typeof`-ը
- Template literal-ով կազմել «այցեքարտ»՝ անուն, տարիք, հոբբի
- Տպել սեփական անվան տառերի քանակը, առաջին և վերջին տառը

📅 Ստուգվում է՝ **Դաս 5 (Ուրբաթ)**

## 📁 Դասի նյութերը

| | |
|---|---|
| [`slides/`](slides/) | Դասի սլայդները |
| [`classwork/`](classwork/) | Դասին գրված կոդը |
| [`students/`](students/) | Աշակերտների տնային և դասարանական աշխատանքները |
