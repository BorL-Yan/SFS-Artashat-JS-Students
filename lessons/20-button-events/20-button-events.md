# Դաս 20 · Կոճակներ (`button`) և իրադարձություններ (events)

🇦🇲 Հայերեն · [🇷🇺 Русский](20-button-events.ru.md)

Շաբաթ 7 · Ուրբաթ · 📗 Լեկցիա

> [🏠 Գլխավոր](../../README.md) · [⬅️ Դաս 19](../19-dom-intro/19-dom-intro.md) · [Դաս 21 ➡️](../21-practice-buttons/21-practice-buttons.md)

## 🎯 Դասի նպատակները

- Իմանալ `<button>` էլեմենտի ատրիբուտները և JS հատկությունները
- Մշակել իրադարձություններ `addEventListener`-ով
- Աշխատել `event` օբյեկտի և `data-*` ատրիբուտների հետ
- Կառավարել կոճակի վիճակը (`disabled`)

## 💻 Դասի կոդը

*Հաշվիչ*
```html
<h2 id="count">0</h2>
<button id="minusBtn" type="button">−</button>
<button id="resetBtn" type="button">Զրոյացնել</button>
<button id="plusBtn"  type="button">+</button>
```
```js
const countEl  = document.querySelector("#count");
const minusBtn = document.querySelector("#minusBtn");
const resetBtn = document.querySelector("#resetBtn");
const plusBtn  = document.querySelector("#plusBtn");

let count = 0;

function render() {
  countEl.textContent = count;
  if (count > 0) countEl.style.color = "green";
  else if (count < 0) countEl.style.color = "red";
  else countEl.style.color = "black";

  minusBtn.disabled = count <= -10;   // սահմանափակում
  plusBtn.disabled  = count >= 10;
}

plusBtn.addEventListener("click", () => { count++; render(); });
minusBtn.addEventListener("click", () => { count--; render(); });
resetBtn.addEventListener("click", () => { count = 0; render(); });
```

*Մի քանի կոճակ՝ `data-*` ատրիբուտներով*
```html
<button class="color-btn" data-color="tomato">Կարմիր</button>
<button class="color-btn" data-color="mediumseagreen">Կանաչ</button>
<button class="color-btn" data-color="royalblue">Կապույտ</button>
```
```js
document.querySelectorAll(".color-btn").forEach(btn => {
  btn.addEventListener("click", (event) => {
    document.body.style.backgroundColor = event.target.dataset.color;
  });
});
```

*Կոճակի ոճավորում*
```css
button {
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  background: #4f46e5;
  color: white;
  cursor: pointer;
}
button:hover    { background: #4338ca; }
button:active   { transform: scale(0.95); }
button:disabled { background: #9ca3af; cursor: not-allowed; }
```

## 🏠 Տնային աշխատանք

- «Like» կոճակ ❤️. սեղմելիս փոխվում է գույնը և տեքստը («Հավանել» ↔ «Հավանած»), իսկ կողքին հաշվվում է սեղմումների քանակը

📅 Ստուգվում է՝ **Դաս 22 (Չորեքշաբթի)**

## 📁 Դասի նյութերը

| | |
|---|---|
| [`slides/`](slides/) | Դասի սլայդները |
| [`classwork/`](classwork/) | Դասին գրված կոդը |
| [`students/`](students/) | Աշակերտների տնային և դասարանական աշխատանքները |
