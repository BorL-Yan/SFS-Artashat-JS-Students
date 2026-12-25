// 1. 
let coins = 100;
console.log(coins);

coins = coins + 50;
console.log(coins);

coins = coins - 70;
console.log(coins);

coins = coins + 1;
console.log(coins);

coins = coins * 2;
console.log(coins);

console.log(typeof coins);
console.log("Ավելանա՝ " + (coins % 4));



// 2. 
let ticketPrice = Number(prompt("Տոմսի գինը՝"));
let ticketCount = Number(prompt("Տոմսերի քանակը՝"));
let popcornPrice = prompt("Պոպկորնի գինը՝");

popcornPrice = Number(popcornPrice);

let total = ticketPrice * ticketCount + popcornPrice;
console.log("Ընդհանուր՝ " + total + " դրամ");
console.log(typeof total);
console.log("5000 դրամը բավարա՞ր է՝ " + (total <= 5000));



// 3. 
let dice = Math.floor(Math.random() * 20) + 1;
console.log("Զառը՝ " + dice);
console.log("Հաղթանա՞կ՝ " + (dice >= 15));

let dice2 = Math.floor(Math.random() * 11) + 10;
console.log("Զառը՝ " + dice2);