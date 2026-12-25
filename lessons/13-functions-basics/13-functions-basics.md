# Դաս 13 · Ֆունկցիաներ. հիմունքներ

🇦🇲 Հայերեն · [🇷🇺 Русский](13-functions-basics.ru.md)

Շաբաթ 5 · Չորեքշաբթի · 📗 Լեկցիա

> [🏠 Գլխավոր](../../README.md) · [⬅️ Դաս 12](../12-practice-loops-challenge/12-practice-loops-challenge.md) · [Դաս 14 ➡️](../14-arrow-scope-callback/14-arrow-scope-callback.md)

## 🎯 Դասի նպատակները

- Հասկանալ, թե ինչու են պետք ֆունկցիաները (DRY՝ «Մի՛ կրկնիր քեզ»)
- Հայտարարել և կանչել ֆունկցիա
- Աշխատել պարամետրերի և `return`-ի հետ

## 💻 Դասի կոդը

```js
// Հայտարարում
function sayHello() {
  console.log("Բարև! 👋");
}
sayHello(); // կանչ

// Պարամետրով
function greet(name) {
  console.log(`Բարև, ${name}!`);
}
greet("Անի");
greet("Դավիթ");

// return
function square(number) {
  return number * number;
}
let result = square(7);
console.log(result); // 49

// Boolean վերադարձնող ֆունկցիա
function isEven(number) {
  return number % 2 === 0;
}
console.log(isEven(4)); // true

// Լռելյայն պարամետր
function welcome(name = "Հյուր") {
  return `Բարի գալուստ, ${name}`;
}
console.log(welcome());       // "Բարի գալուստ, Հյուր"
console.log(welcome("Մարի")); // "Բարի գալուստ, Մարի"
```

## 🏠 Տնային աշխատանք

- `rectangleArea(width, height)` ֆունկցիա
- `celsiusToFahrenheit(c)` ֆունկցիա
- Նախորդ շաբաթների 2 առաջադրանք վերագրել ֆունկցիաներով

📅 Ստուգվում է՝ **Դաս 14 (Ուրբաթ)**

## 📁 Դասի նյութերը

| | |
|---|---|
| [`slides/`](slides/) | Դասի սլայդները |
| [`classwork/`](classwork/) | Դասին գրված կոդը |
| [`students/`](students/) | Աշակերտների տնային և դասարանական աշխատանքները |
