# Դաս 23 · Ձևեր (`form`), իրադարձություններ և վալիդացիա

🇦🇲 Հայերեն · [🇷🇺 Русский](23-forms-validation.ru.md)

Շաբաթ 8 · Ուրբաթ · 📗 Լեկցիա

> [🏠 Գլխավոր](../../README.md) · [⬅️ Դաս 22](../22-label-input/22-label-input.md) · [Դաս 24 ➡️](../24-practice-interactive-forms/24-practice-interactive-forms.md)

## 🎯 Դասի նպատակները

- Աշխատել `<form>` էլեմենտի և `submit` իրադարձության հետ
- Ստուգել մուտքագրված տվյալները (HTML և JS վալիդացիա)
- Ցույց տալ սխալի հաղորդագրություններ `label`-ի կողքին
- Աշխատել `radio`, `checkbox` և `select` էլեմենտների հետ

## 💻 Դասի կոդը

**Գրանցման ձև**
```html
<form id="regForm" novalidate>
  <label for="userName">Անուն</label>
  <input id="userName" type="text">
  <small class="error-text" id="nameError"></small>

  <label for="userAge">Տարիք</label>
  <input id="userAge" type="number">
  <small class="error-text" id="ageError"></small>

  <p>Դասընթացի ձևաչափը</p>
  <label><input type="radio" name="format" value="online" checked> Առցանց</label>
  <label><input type="radio" name="format" value="offline"> Լսարանում</label>

  <button type="submit">Գրանցվել</button>
</form>
<p id="successMsg"></p>
```
```js
const form = document.querySelector("#regForm");
const userName = document.querySelector("#userName");
const userAge = document.querySelector("#userAge");
const nameError = document.querySelector("#nameError");
const ageError = document.querySelector("#ageError");
const successMsg = document.querySelector("#successMsg");

function showError(input, errorEl, message) {
  errorEl.textContent = message;
  input.classList.toggle("error", message !== "");
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // չթարմացնել էջը
  let isValid = true;

  if (userName.value.trim().length < 2) {
    showError(userName, nameError, "Անունը պետք է լինի առնվազն 2 տառ");
    isValid = false;
  } else {
    showError(userName, nameError, "");
  }

  const age = Number(userAge.value);
  if (age < 10 || age > 18) {
    showError(userAge, ageError, "Տարիքը պետք է լինի 10-ից 18");
    isValid = false;
  } else {
    showError(userAge, ageError, "");
  }

  if (isValid) {
    const format = document.querySelector('input[name="format"]:checked').value;
    successMsg.textContent = `✅ ${userName.value}, դու գրանցվեցիր (${format})`;
    form.reset();
  }
});
```
```css
.error      { border: 2px solid crimson; }
.error-text { color: crimson; display: block; }
```

## 🏠 Տնային աշխատանք

- Մուտքի ձև (email + գաղտնաբառ). սխալների հաղորդագրություններ, «Ցույց տալ գաղտնաբառը» checkbox

📅 Ստուգվում է՝ **Դաս 25 (Չորեքշաբթի)**

## 📁 Դասի նյութերը

| | |
|---|---|
| [`slides/`](slides/) | Դասի սլայդները |
| [`classwork/`](classwork/) | Դասին գրված կոդը |
| [`students/`](students/) | Աշակերտների տնային և դասարանական աշխատանքները |
