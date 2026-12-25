# Դաս 19 · DOM-ի ներածություն. ինչպես է JS-ը "խոսում" HTML-ի հետ

🇦🇲 Հայերեն · [🇷🇺 Русский](19-dom-intro.ru.md)

Շաբաթ 7 · Չորեքշաբթի · 📗 Լեկցիա

> [🏠 Գլխավոր](../../README.md) · [⬅️ Դաս 18](../18-practice-midterm-data/18-practice-midterm-data.md) · [Դաս 20 ➡️](../20-button-events/20-button-events.md)

## 🎯 Դասի նպատակները

- Հասկանալ, թե ինչ է DOM-ը
- Գտնել էլեմենտներ էջում
- Փոխել էլեմենտների տեքստը, ոճը, դասերը (class) և ատրիբուտները
- Ստեղծել և հեռացնել էլեմենտներ

## 💻 Դասի կոդը

```html
<h1 id="title">Բարև</h1>
<p class="info">Առաջին պարբերություն</p>
<p class="info">Երկրորդ պարբերություն</p>
<ul id="list"></ul>
```
```js
const title = document.getElementById("title");
title.textContent = "Բարև, DOM! 🌳";
title.style.color = "darkblue";
title.style.backgroundColor = "lightyellow";

const firstInfo = document.querySelector(".info");     // առաջինը
const allInfo = document.querySelectorAll(".info");    // բոլորը
allInfo.forEach(p => p.classList.add("highlight"));

// Ցուցակ զանգվածից
const hobbies = ["ֆուտբոլ", "շախմատ", "երաժշտություն"];
const list = document.querySelector("#list");
hobbies.forEach(hobby => {
  const li = document.createElement("li");
  li.textContent = hobby;
  list.append(li);
});
```

## 🏠 Տնային աշխատանք

- «Իմ մասին» էջ. HTML-ում միայն դատարկ `<div id="app">`, իսկ ամբողջ բովանդակությունը (վերնագիր, նկար, հոբբիների ցուցակ) ստեղծել JS-ով՝ օբյեկտի տվյալներից

📅 Ստուգվում է՝ **Դաս 20 (Ուրբաթ)**

## 📁 Դասի նյութերը

| | |
|---|---|
| [`slides/`](slides/) | Դասի սլայդները |
| [`classwork/`](classwork/) | Դասին գրված կոդը |
| [`students/`](students/) | Աշակերտների տնային և դասարանական աշխատանքները |
