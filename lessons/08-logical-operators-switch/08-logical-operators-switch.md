# Դաս 8 · Տրամաբանական օպերատորներ և `switch`

🇦🇲 Հայերեն · [🇷🇺 Русский](08-logical-operators-switch.ru.md)

Շաբաթ 3 · Ուրբաթ · 📗 Լեկցիա

> [🏠 Գլխավոր](../../README.md) · [⬅️ Դաս 7](../07-if-else/07-if-else.md) · [Դաս 9 ➡️](../09-practice-decisions/09-practice-decisions.md)

## 🎯 Դասի նպատակները

- Միավորել պայմանները `&&`, `||`, `!` օպերատորներով
- Օգտագործել `switch` կառուցվածքը
- Ընտրել՝ երբ `if`, երբ `switch`

## 💻 Դասի կոդը

```js
let age = 14;
let hasPermission = true;

if (age >= 13 && hasPermission) {
  console.log("Կարող ես գրանցվել ✅");
}

let day = "շաբաթ";
if (day === "շաբաթ" || day === "կիրակի") {
  console.log("Հանգստյան օր է 🎉");
}

// switch
let dayNumber = 3;
switch (dayNumber) {
  case 1:
    console.log("Երկուշաբթի");
    break;
  case 2:
    console.log("Երեքշաբթի");
    break;
  case 3:
    console.log("Չորեքշաբթի");
    break;
  case 6:
  case 7:
    console.log("Հանգստյան օր");
    break;
  default:
    console.log("Այլ օր");
}
```

## 🏠 Տնային աշխատանք

- «Մուտք». ճիշտ մուտքանունի **և** գաղտնաբառի դեպքում՝ «Բարի գալուստ», հակառակ դեպքում՝ «Սխալ տվյալներ»
- Հաշվիչ `switch`-ով. թիվ1, գործողություն (`+ - * /`), թիվ2

📅 Ստուգվում է՝ **Դաս 10 (Չորեքշաբթի)**

## 📁 Դասի նյութերը

| | |
|---|---|
| [`slides/`](slides/) | Դասի սլայդները |
| [`classwork/`](classwork/) | Դասին գրված կոդը |
| [`students/`](students/) | Աշակերտների տնային և դասարանական աշխատանքները |
