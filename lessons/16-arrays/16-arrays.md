# Դաս 16 · Զանգվածներ (Arrays)

🇦🇲 Հայերեն · [🇷🇺 Русский](16-arrays.ru.md)

Շաբաթ 6 · Չորեքշաբթի · 📗 Լեկցիա

> [🏠 Գլխավոր](../../README.md) · [⬅️ Դաս 15](../15-practice-function-factory/15-practice-function-factory.md) · [Դաս 17 ➡️](../17-objects-array-methods/17-objects-array-methods.md)

## 🎯 Դասի նպատակները

- Ստեղծել զանգված, դիմել տարրերին ինդեքսով
- Ավելացնել/հեռացնել տարրեր
- Անցնել զանգվածով ցիկլերի և `forEach`-ի միջոցով

## 💻 Դասի կոդը

```js
const fruits = ["խնձոր", "տանձ", "նուռ"];

console.log(fruits[0]);                  // "խնձոր"
console.log(fruits.length);              // 3
console.log(fruits[fruits.length - 1]);  // "նուռ"

fruits.push("ծիրան");     // ավելացնել վերջում
fruits.unshift("բալ");    // ավելացնել սկզբում
fruits.pop();             // հեռացնել վերջինը
console.log(fruits.includes("տանձ")); // true

// for...of
for (const fruit of fruits) {
  console.log(fruit);
}

// forEach
fruits.forEach((fruit, index) => {
  console.log(`${index + 1}. ${fruit}`);
});

// Միջին գնահատական
const scores = [8, 9, 6, 10, 7];
let total = 0;
for (const score of scores) {
  total += score;
}
console.log("Միջինը՝", total / scores.length); // 8
```

## 🏠 Տնային աշխատանք

- 7 սիրելի ֆիլմերի/խաղերի զանգված. տպել համարակալված ցուցակ
- Ֆունկցիա `findMax(numbers)` — ամենամեծ թիվը զանգվածում
- Գնումների ցուցակ. ավելացնել, հեռացնել, ստուգել՝ կա՞ արդյոք «հաց»

📅 Ստուգվում է՝ **Դաս 17 (Ուրբաթ)**

## 📁 Դասի նյութերը

| | |
|---|---|
| [`slides/`](slides/) | Դասի սլայդները |
| [`classwork/`](classwork/) | Դասին գրված կոդը |
| [`students/`](students/) | Աշակերտների տնային և դասարանական աշխատանքները |
