# Հուշաթերթ · `button`, `label`, `input`, `table`

🇦🇲 Հայերեն · [🇷🇺 Русский](button-label-table.ru.md)

> [🏠 Գլխավոր](../README.md)

Հատկություններ և մեթոդներ, որոնք օգտագործում ենք Դաս 20–27-ում և ավարտական նախագծում։

## `<button>`

**HTML ատրիբուտներ և JS հատկություններ**

| Ատրիբուտ / հատկություն | Նկարագրություն | JS օրինակ |
|---|---|---|
| `type` | `"button"` (պարզ կոճակ), `"submit"` (ուղարկում է ձևը. ձևի ներսում լռելյայնն է), `"reset"` (մաքրում է ձևը) | `btn.type = "button"` |
| `disabled` | Կոճակն անջատված է, չի սեղմվում | `btn.disabled = true` |
| `textContent` | Կոճակի տեքստը | `btn.textContent = "Սկսել"` |
| `innerHTML` | Տեքստ + HTML (օր.՝ պատկերակ). միայն վստահելի բովանդակության համար | `btn.innerHTML = "<b>OK</b>"` |
| `id`, `className` | Նույնացուցիչ և դասեր | `btn.id = "startBtn"` |
| `classList` | Դասերի կառավարում | `btn.classList.toggle("active")` |
| `style` | Inline ոճեր | `btn.style.backgroundColor = "gold"` |
| `dataset` | `data-*` ատրիբուտներ | `btn.dataset.color` ← `data-color="red"` |
| `title` | Հուշում մկնիկը պահելիս | `btn.title = "Սեղմիր ինձ"` |
| `name`, `value` | Ուղարկվում են ձևի հետ | `btn.value = "yes"` |
| `autofocus` | Ֆոկուս էջը բացելիս | `<button autofocus>` |
| `form` | Ձևը, որին պատկանում է կոճակը (կարդալու համար) | `btn.form` |

**Մեթոդներ**

| Մեթոդ | Նկարագրություն |
|---|---|
| `addEventListener(type, fn)` | Իրադարձության մշակիչ ավելացնել |
| `removeEventListener(type, fn)` | Մշակիչը հեռացնել |
| `click()` | Ծրագրային «սեղմում» |
| `focus()` / `blur()` | Ֆոկուս տալ / հանել |

**Իրադարձություններ** — `click`, `dblclick`, `mouseenter`, `mouseleave`, `mousedown`, `mouseup`, `focus`, `blur`

**CSS վիճակներ** — `:hover`, `:active`, `:focus`, `:focus-visible`, `:disabled`

## `<label>`

| Ատրիբուտ / հատկություն | Նկարագրություն | JS օրինակ |
|---|---|---|
| `for` (HTML) / `htmlFor` (JS) | Կապված դաշտի `id`-ն | `label.htmlFor = "email"` |
| `control` | Կապված դաշտը (կարդալու համար) | `label.control.focus()` |
| `form` | Կապված դաշտի ձևը (կարդալու համար) | `label.form` |
| `textContent` / `innerText` | Պիտակի տեքստը | `label.textContent = "Ձայնը՝ 70%"` |
| `id`, `classList`, `style` | Ինչպես ցանկացած էլեմենտի դեպքում | `label.classList.add("error")` |

**Կապված հատկություն `input`-ում** — `input.labels` (տվյալ դաշտի բոլոր `label`-ների ցուցակը)

**Վարքագիծ**
- `label`-ի վրա սեղմելը ֆոկուսը տալիս է դաշտին, իսկ checkbox/radio-ի դեպքում՝ նշում/հանում է այն
- Էկրանի ընթերցիչները կարդում են `label`-ը, երբ ֆոկուսը դաշտի վրա է ♿
- Կապելու 2 եղանակ.
```html
<!-- 1. for + id -->
<label for="email">Email</label>
<input id="email" type="email">

<!-- 2. Ներդրված -->
<label>
  <input type="checkbox"> Հիշել ինձ
</label>
```

## `<input>` (համառոտ, `label`-ի հետ աշխատելու համար)

| Հատկություն | Նկարագրություն |
|---|---|
| `value` | Արժեքը (**միշտ տեքստ**) |
| `valueAsNumber` | Արժեքը՝ որպես թիվ (`number`, `range`, `date`) |
| `checked` | Նշված է՞ (checkbox, radio) |
| `type` | Դաշտի տեսակը (կարելի է փոխել. օր.՝ `password` → `text`) |
| `placeholder` | Հուշող տեքստ |
| `disabled`, `readOnly`, `required` | Վիճակներ |
| `min`, `max`, `step`, `minLength`, `maxLength` | Սահմանափակումներ |
| `labels` | Կապված `label`-ները |

**Իրադարձություններ** — `input` (ամեն փոփոխության ժամանակ), `change` (փոփոխությունն ավարտելիս), `focus`, `blur`, `keydown`

## `<table>`

**Կառուցվածք**

| Էլեմենտ | Դերը |
|---|---|
| `<table>` | Աղյուսակ |
| `<caption>` | Վերնագիր |
| `<thead>` | Գլխամասի տողեր |
| `<tbody>` | Հիմնական տվյալներ |
| `<tfoot>` | Ամփոփիչ տողեր |
| `<tr>` | Տող |
| `<th>` | Վերնագրի բջիջ (`scope="col"` / `scope="row"`) |
| `<td>` | Տվյալի բջիջ (`colspan`, `rowspan`) |

**`table` օբյեկտի հատկություններ և մեթոդներ**

| Հատկություն / մեթոդ | Նկարագրություն | Օրինակ |
|---|---|---|
| `rows` | Աղյուսակի բոլոր տողերը | `table.rows.length` |
| `tBodies` | Բոլոր `tbody`-ները | `table.tBodies[0]` |
| `tHead`, `tFoot`, `caption` | Համապատասխան մասերը | `table.tHead` |
| `insertRow(index)` | Նոր տող (առանց արգումենտի կամ `-1`՝ վերջում) | `table.insertRow()` |
| `deleteRow(index)` | Ջնջել տողը | `table.deleteRow(1)` |
| `createTHead()`, `createTFoot()`, `createCaption()`, `createTBody()` | Ստեղծել մասերը | `table.createCaption().textContent = "Մատյան"` |
| `deleteTHead()`, `deleteTFoot()`, `deleteCaption()` | Ջնջել մասերը | `table.deleteCaption()` |

**`tbody` / `thead` / `tfoot`** — `rows`, `insertRow()`, `deleteRow()`

**`tr` (տող)**

| Հատկություն / մեթոդ | Նկարագրություն |
|---|---|
| `cells` | Տողի բջիջները |
| `insertCell(index)` | Նոր բջիջ |
| `deleteCell(index)` | Ջնջել բջիջը |
| `rowIndex` | Տողի ինդեքսը ամբողջ աղյուսակում |
| `sectionRowIndex` | Տողի ինդեքսը իր մասում (`tbody`) |

**`td` / `th` (բջիջ)**

| Հատկություն | Նկարագրություն |
|---|---|
| `cellIndex` | Բջջի ինդեքսը տողում |
| `colSpan`, `rowSpan` | Միավորում |
| `textContent` | Բջջի տեքստը |
| `scope` (`th`) | `"col"` կամ `"row"` |

**Օգտակար CSS** — `border-collapse: collapse`, `tbody tr:nth-child(even)`, `tr:hover`, `thead th { position: sticky; top: 0; }`
