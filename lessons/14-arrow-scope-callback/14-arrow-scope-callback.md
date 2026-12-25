# Դաս 14 · Arrow ֆունկցիաներ, տեսանելիության տիրույթ (scope), callback

🇦🇲 Հայերեն · [🇷🇺 Русский](14-arrow-scope-callback.ru.md)

Շաբաթ 5 · Ուրբաթ · 📗 Լեկցիա

> [🏠 Գլխավոր](../../README.md) · [⬅️ Դաս 13](../13-functions-basics/13-functions-basics.md) · [Դաս 15 ➡️](../15-practice-function-factory/15-practice-function-factory.md)

## 🎯 Դասի նպատակները

- Գրել function expression և arrow ֆունկցիաներ
- Հասկանալ scope-ը (global, local, block)
- Ծանոթանալ callback-ին՝ ֆունկցիան որպես արգումենտ (նախապատրաստություն իրադարձություններին)

## 💻 Դասի կոդը

```js
// Function expression
const multiply = function (a, b) {
  return a * b;
};

// Arrow
const add = (a, b) => a + b;
const double = n => n * 2;
const sayHi = () => console.log("Ողջույն!");

// Scope
let globalMessage = "Ես տեսանելի եմ ամենուր";
function showScope() {
  let localMessage = "Ես տեսանելի եմ միայն ֆունկցիայի ներսում";
  console.log(globalMessage); // ✅
  console.log(localMessage);  // ✅
}
showScope();
// console.log(localMessage); // ❌ ReferenceError

// Callback
function doTwice(action) {
  action();
  action();
}
doTwice(() => console.log("Ծափ 👏"));

// setTimeout և setInterval
setTimeout(() => console.log("3 վայրկյան անցավ ⏰"), 3000);

let counter = 5;
const timerId = setInterval(() => {
  console.log(counter);
  counter--;
  if (counter < 0) {
    clearInterval(timerId);
    console.log("Ավարտ!");
  }
}, 1000);
```

## 🏠 Տնային աշխատանք

- Երեկվա ֆունկցիաները վերագրել arrow ձևով
- `setInterval`-ով ժամաչափ, որը ամեն վայրկյան տպում է «Անցել է N վայրկյան» և կանգ է առնում 10-ի վրա

📅 Ստուգվում է՝ **Դաս 16 (Չորեքշաբթի)**

## 📁 Դասի նյութերը

| | |
|---|---|
| [`slides/`](slides/) | Դասի սլայդները |
| [`classwork/`](classwork/) | Դասին գրված կոդը |
| [`students/`](students/) | Աշակերտների տնային և դասարանական աշխատանքները |
