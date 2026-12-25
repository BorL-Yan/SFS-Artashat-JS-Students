# Դաս 22 · `label` և `input`. տվյալների մուտքագրում

🇦🇲 Հայերեն · [🇷🇺 Русский](22-label-input.ru.md)

Շաբաթ 8 · Չորեքշաբթի · 📗 Լեկցիա

> [🏠 Գլխավոր](../../README.md) · [⬅️ Դաս 21](../21-practice-buttons/21-practice-buttons.md) · [Դաս 23 ➡️](../23-forms-validation/23-forms-validation.md)

## 🎯 Դասի նպատակները

- Հասկանալ `<label>`-ի նշանակությունը և այն `input`-ին կապելու երկու եղանակը
- Իմանալ `label`-ի և `input`-ի JS հատկությունները
- Կիրառել «input → button → արդյունք» օրինաչափությունը
- Օգտագործել `label`-ը նաև դինամիկ տեքստ ցույց տալու համար

## 💻 Դասի կոդը

*Ողջույնի հավելված*
```html
<label for="nameInput">Քո անունը՝</label>
<input type="text" id="nameInput" placeholder="Օր.՝ Անի">
<button id="greetBtn" type="button">Ողջունել</button>
<p id="result"></p>
```
```js
const nameInput = document.querySelector("#nameInput");
const greetBtn  = document.querySelector("#greetBtn");
const result    = document.querySelector("#result");

greetBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  if (name === "") {
    result.textContent = "Խնդրում եմ, գրիր անունդ ✍️";
    return;
  }
  result.textContent = `Բարև, ${name}! 👋`;
});
```

*`label`, որը ցույց է տալիս սահիչի արժեքը*
```html
<label for="volume" id="volumeLabel">Ձայնը՝ 50%</label>
<input type="range" id="volume" min="0" max="100" value="50">
```
```js
const volume = document.querySelector("#volume");
const volumeLabel = document.querySelector("#volumeLabel");

volume.addEventListener("input", () => {
  volumeLabel.textContent = `Ձայնը՝ ${volume.value}%`;
});

console.log(volumeLabel.htmlFor);  // "volume"
console.log(volumeLabel.control);  // <input type="range" ...>
```

*Checkbox-ը կառավարում է կոճակը*
```html
<label>
  <input type="checkbox" id="agree"> Համաձայն եմ կանոններին
</label>
<button id="submitBtn" type="button" disabled>Ուղարկել</button>
```
```js
const agree = document.querySelector("#agree");
const submitBtn = document.querySelector("#submitBtn");

agree.addEventListener("change", () => {
  submitBtn.disabled = !agree.checked;
});
```

## 🏠 Տնային աշխատանք

- Ջերմաստիճանի փոխարկիչ. `label` + `input type="number"` + կոճակ → արդյունքը `label`-ում կամ `span`-ում
- `input type="color"` + `label`, որը ցույց է տալիս ընտրված գույնի կոդը (`#ff0000`)

📅 Ստուգվում է՝ **Դաս 23 (Ուրբաթ)**

## 📁 Դասի նյութերը

| | |
|---|---|
| [`slides/`](slides/) | Դասի սլայդները |
| [`classwork/`](classwork/) | Դասին գրված կոդը |
| [`students/`](students/) | Աշակերտների տնային և դասարանական աշխատանքները |
