// let zariKwxeriQanaky = 7
// // 1
// let random = Math.random()
// // 2
// let randoMuityply = random * zariKwxeriQanaky
// // 3
// // let floorRandomNumber = Math.floor(randoMuityply)
// console.log(`Zhari tivne ${floorRandomNumber + 1}`)

let buf = 9

let dice = Math.floor(Math.random() * (20-buf)) + 1 + buf
console.log(`Zar@ ${dice}`)

let win = dice >= 15
console.log(`Aqtanaq ${win}`)

