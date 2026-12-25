# Դաս 31 · AI ասիստենտները կոդի խմբագրիչում և դեբագինգ

🇦🇲 Հայերեն · [🇷🇺 Русский](31-ai-in-editor-debugging.ru.md)

Շաբաթ 11 · Չորեքշաբթի · 📗 Լեկցիա

> [🏠 Գլխավոր](../../README.md) · [⬅️ Դաս 30](../30-practice-ai-tutor/30-practice-ai-tutor.md) · [Դաս 32 ➡️](../32-fetch-json-api/32-fetch-json-api.md)

## 🎯 Դասի նպատակները

- Ծանոթանալ VS Code-ի AI ասիստենտներին (inline առաջարկներ և chat)
- Տիրապետել դեբագինգի համակարգված մոտեցմանը
- Օգտագործել AI-ը code review-ի և refactoring-ի համար
- Իմանալ ռիսկերը
- Ստանալ ավարտական նախագծի առաջադրանքը

## 💻 Դասի կոդը

**Դեբագինգի համար** *(ամենատարածված սխալը)*
```html
<!-- ❌ script-ը միացված է <head>-ում, էլեմենտները դեռ չկան -->
<head>
  <script src="script.js"></script>
</head>
<body>
  <button id="startBtn">Սկսել</button>
</body>
```
```js
const startBtn = document.querySelector("#startBtn");
startBtn.addEventListener("click", () => alert("Սկսեցինք!"));
// TypeError: Cannot read properties of null (reading 'addEventListener')
```

## 🏠 Տնային աշխատանք

- Ընտրել ավարտական նախագծի գաղափարը և գրել 1 էջանոց նկարագրություն (spec). անվանումը, ինչ է անում, ում համար է, 5 հիմնական հնարավորություն, էջի ձեռքով նկարված էսքիզը

📅 Ստուգվում է՝ **Դաս 32 (Ուրբաթ)**

## 📁 Դասի նյութերը

| | |
|---|---|
| [`slides/`](slides/) | Դասի սլայդները |
| [`classwork/`](classwork/) | Դասին գրված կոդը |
| [`students/`](students/) | Աշակերտների տնային և դասարանական աշխատանքները |
