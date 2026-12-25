# Դաս 7 · Պայմանական օպերատոր `if` / `else`

🇦🇲 Հայերեն · [🇷🇺 Русский](07-if-else.ru.md)

Շաբաթ 3 · Չորեքշաբթի · 📗 Լեկցիա

> [🏠 Գլխավոր](../../README.md) · [⬅️ Դաս 6](../06-practice-mini-calculators/06-practice-mini-calculators.md) · [Դաս 8 ➡️](../08-logical-operators-switch/08-logical-operators-switch.md)

## 🎯 Դասի նպատակները

- Ծրագրում որոշումներ կայացնել `if`, `else if`, `else`-ի միջոցով
- Հասկանալ truthy և falsy արժեքները
- Օգտագործել եռանդամ (ternary) օպերատորը

## 💻 Դասի կոդը

```js
let temperature = 25;

if (temperature > 30) {
  console.log("Շատ շոգ է 🥵");
} else if (temperature > 15) {
  console.log("Հաճելի եղանակ է 😊");
} else {
  console.log("Ցուրտ է 🥶");
}

// Գնահատական
let score = Number(prompt("Մուտքագրիր միավորը (0–100)"));

if (score >= 90) {
  console.log("Գերազանց 🏆");
} else if (score >= 70) {
  console.log("Լավ 👍");
} else if (score >= 50) {
  console.log("Բավարար 🙂");
} else {
  console.log("Անբավարար. փորձիր նորից 💪");
}

// Ternary
let age = 15;
let status = age >= 18 ? "չափահաս" : "անչափահաս";
console.log(status);
```

## 🏠 Տնային աշխատանք

- Զույգ/կենտ թվի ստուգում
- Ֆիլմի տարիքային սահմանափակում. տարիքը → «Կարող ես դիտել 12+ / 16+ / 18+ ֆիլմեր»
- Երկու թվի համեմատում. ո՞րն է մեծ, թե՞ հավասար են

📅 Ստուգվում է՝ **Դաս 8 (Ուրբաթ)**

## 📁 Դասի նյութերը

| | |
|---|---|
| [`slides/`](slides/) | Դասի սլայդները |
| [`classwork/`](classwork/) | Դասին գրված կոդը |
| [`students/`](students/) | Աշակերտների տնային և դասարանական աշխատանքները |
