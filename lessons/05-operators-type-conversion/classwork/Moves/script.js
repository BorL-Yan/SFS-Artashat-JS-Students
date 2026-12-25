let ticketPrice;
let ticketCount;
let popkornPrice;

ticketPrice = parseInt(prompt("Մեկ տոմսի գինը"))
ticketCount = parseInt(prompt("Տոմսերի քանակը"))
popkornPrice = prompt("Պօպկորնի գինը")

let finalValue = ticketPrice * ticketCount + popkornPrice;
console.log(`Your final price is ${finalValue}. Final value type ${typeof(finalValue)}` )

let valueToSatisfy = 5000 >= finalValue; 

console.log(`5000 դրամը բավարա՞ր է : ${valueToSatisfy}`)

