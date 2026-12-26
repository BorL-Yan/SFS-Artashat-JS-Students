// let coins = 100;
// coins += 50;

// console.log(`coins = ${coins}` )

// coins  -= 70
// console.log(`coins ${coins}` )

// coins++
// console.log(`coins ${coins}` )

// coins *= 2
// console.log(`coins ${coins}` )

// let remainder = coins % 4;
// console.log(` = ${coins % 4}` )

// let value = "25"
// let newNamber = Number(value) + 5;
// console.log(newNamber);

let tickytPrice;
let tickytCount;
let popkornPrice;

tickytPrice = parseInt(prompt("mek tomsi giny"))
tickytCount = parseInt(prompt("tomseri qanaky"))
popkornPrice = parseInt(prompt("popkorni giny"))

let finalValu = tickytPrice * tickytCount + popkornPrice
console.log(`youre final prics is ${finalValu}`)

let valueToSatisfy = 5000 >= finalValu;

console.log(`5000 dramy bavarar e ${valueToSatisfy} `)

