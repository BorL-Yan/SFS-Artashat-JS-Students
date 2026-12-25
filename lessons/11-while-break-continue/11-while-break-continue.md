# Դաս 11 · `while`, `do...while`, `break`, `continue`

🇦🇲 Հայերեն · [🇷🇺 Русский](11-while-break-continue.ru.md)

Շաբաթ 4 · Ուրբաթ · 📗 Լեկցիա

> [🏠 Գլխավոր](../../README.md) · [⬅️ Դաս 10](../10-for-loop/10-for-loop.md) · [Դաս 12 ➡️](../12-practice-loops-challenge/12-practice-loops-challenge.md)

## 🎯 Դասի նպատակները

- Օգտագործել `while`, երբ կրկնությունների քանակը նախապես հայտնի չէ
- Կառավարել ցիկլը `break`-ով և `continue`-ով
- Խուսափել անվերջ ցիկլերից

## 💻 Դասի կոդը

```js
// while
let money = 10;
let months = 0;
while (money < 1000) {
  money *= 2;
  months++;
}
console.log(`${months} ամսում կունենաս ${money} դրամ`);

// continue՝ բաց թողնել 3-ի պատիկները
for (let i = 1; i <= 10; i++) {
  if (i % 3 === 0) continue;
  console.log(i);
}

// «Գուշակիր թիվը»
const secret = Math.floor(Math.random() * 10) + 1;
let attempts = 0;

while (true) {
  const input = prompt("Գուշակիր թիվը 1-ից 10");
  if (input === null) break;          // սեղմեց «Cancel»
  const guess = Number(input);
  attempts++;

  if (guess === secret) {
    alert(`Ճիշտ է! 🎉 Փորձերի քանակը՝ ${attempts}`);
    break;
  } else if (guess > secret) {
    alert("Փոքր է ⬇️");
  } else {
    alert("Մեծ է ⬆️");
  }
}
```

## 🏠 Տնային աշխատանք

- `do...while`-ով խնդրել թիվ, մինչև օգտատերը մուտքագրի 1-ից 10 միջակայքի թիվ
- Գտնել առաջին թիվը, որը բաժանվում է և՛ 7-ի, և՛ 13-ի (`break`-ով)

📅 Ստուգվում է՝ **Դաս 13 (Չորեքշաբթի)**

## 📁 Դասի նյութերը

| | |
|---|---|
| [`slides/`](slides/) | Դասի սլայդները |
| [`classwork/`](classwork/) | Դասին գրված կոդը |
| [`students/`](students/) | Աշակերտների տնային և դասարանական աշխատանքները |
