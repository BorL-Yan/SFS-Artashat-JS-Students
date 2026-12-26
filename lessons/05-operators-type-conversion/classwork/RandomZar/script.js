
//1. Math.random() => [0: 1) => 0.54675473 || 0.1234141 0.99999999


// let zariKwxeriQanaky = 3532;

// // 1
// let random = Math.random(); // [0; 1)
// // 2
// let randomMultyply = random * zariKwxeriQanaky; // [0; 6), orinak 4.567
// // 3
// let floorRandomNumber = Math.floor(randomMultyply); // 4

// let zarValue = Math.floor(Math.random() * zariKwxeriQanaky) + 1

// console.log(`Զարի թիվն է ${zarValue}`) 

let buf = 9;

let dice = Math.floor(Math.random() * (20 - 9)) + 1 + 9
 //[10: 20]


console.log(`Զառը ${dice}`)

let win = dice >= 15;
console.log(`Հաղթանակ՞ ${win}`)