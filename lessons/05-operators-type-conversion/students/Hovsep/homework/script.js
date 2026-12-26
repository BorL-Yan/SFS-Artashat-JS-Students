// 1. 
let a = Number(prompt("Առաջին թիվը՝"));
let b = Number(prompt("Երկրորդ թիվը՝"));
console.log("Գումար՝ " + (a + b));
console.log("Տարբերություն՝ " + (a - b));
console.log("Արտադրյալ՝ " + (a * b));
console.log("Քանորդ՝ " + Math.floor(a / b));
console.log("Մնացորդ՝ " + (a % b));

// 2. 
let random = Math.floor(Math.random() * 100) + 1;
console.log("Պատահական թիվ՝ " + random);

// 3. 
let score = 0;
score += 10;
score += 10;
score += 10;
score += 10;
score += 10;
console.log("Հաշիվ՝ " + score);

// 4.
let num = Number(prompt("Մուտքագրիր թիվ՝"));
console.log("Զույգ է՝ " + (num % 2 === 0));

// 5. 
console.log(Number(5) + Number(3));



// 6. 

// 7. 
let g1 = Number(prompt("Առաջին գնահատականը՝"));
let g2 = Number(prompt("Երկրորդ գնահատականը՝"));
let g3 = Number(prompt("Երրորդ գնահատականը՝"));

let sum = g1 + g2 + g3;
let average = sum / 3;


console.log(average);
console.log(Math.round(average));
console.log(Math.max(g1, g2, g3));

// 8. 
let age = Number(prompt("Քո տարիքը՝"));
let height = Number(prompt("Քո հասակը սմ-ով՝"));
console.log(age >= 12 && height >= 140);

// 9. 
let hour = 22;
console.log((hour + 5) % 24);


// 10.




// 11.