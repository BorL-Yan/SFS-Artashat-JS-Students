# Դաս 17 · Օբյեկտներ և զանգվածների մեթոդներ

🇦🇲 Հայերեն · [🇷🇺 Русский](17-objects-array-methods.ru.md)

Շաբաթ 6 · Ուրբաթ · 📗 Լեկցիա

> [🏠 Գլխավոր](../../README.md) · [⬅️ Դաս 16](../16-arrays/16-arrays.md) · [Դաս 18 ➡️](../18-practice-midterm-data/18-practice-midterm-data.md)

## 🎯 Դասի նպատակները

- Ստեղծել օբյեկտներ, կարդալ և փոխել դրանց հատկությունները
- Աշխատել **օբյեկտների զանգվածի** հետ (ապագա աղյուսակների տվյալները)
- Կիրառել `map`, `filter`, `find`

## 💻 Դասի կոդը

```js
const student = {
  name: "Անի",
  age: 14,
  score: 92,
  hobbies: ["շախմատ", "նկարչություն"],
  introduce() {
    console.log(`Ես ${this.name}ն եմ`);
  }
};

console.log(student.name);       // "Անի"
console.log(student["age"]);     // 14
student.city = "Գյումրի";        // ավելացնել
student.score = 95;              // փոխել
student.introduce();

// Օբյեկտների զանգված
const students = [
  { name: "Անի",    age: 14, score: 92 },
  { name: "Դավիթ",  age: 15, score: 67 },
  { name: "Մարիամ", age: 13, score: 85 },
  { name: "Տիգրան", age: 16, score: 45 }
];

// map — միայն անունները
const names = students.map(s => s.name);
console.log(names); // ["Անի", "Դավիթ", "Մարիամ", "Տիգրան"]

// filter — 50 և ավելի միավոր ունեցողները
const passed = students.filter(s => s.score >= 50);

// find — գտնել ըստ անվան
const found = students.find(s => s.name === "Մարիամ");
console.log(found.score); // 85

// Շղթա
const topNames = students
  .filter(s => s.score >= 80)
  .map(s => s.name.toUpperCase());

// Աղյուսակ կոնսոլում
console.table(students);
```

## 🏠 Տնային աշխատանք

- 5 գրքի օբյեկտների զանգված (`title`, `author`, `year`, `pages`). տպել 2000 թվականից հետո գրվածները, գտնել ամենահաստ գիրքը
- `console.table`-ով ցույց տալ արդյունքը

📅 Ստուգվում է՝ **Դաս 19 (Չորեքշաբթի)**

## 📁 Դասի նյութերը

| | |
|---|---|
| [`slides/`](slides/) | Դասի սլայդները |
| [`classwork/`](classwork/) | Դասին գրված կոդը |
| [`students/`](students/) | Աշակերտների տնային և դասարանական աշխատանքները |
