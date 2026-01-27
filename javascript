// This is a basic JavaScript program

// 1. Function to greet a person
function greet(name) {
  return "Hello, " + name + "!";
}

const personName = "John";
const greeting = greet(personName);
console.log(greeting);

// 2. Create an array of numbers
const numbers = [1, 2, 3, 4, 5];

// 3. Calculate the sum of numbers in the array
let sum = 0;
for (const num of numbers) {
  sum += num;
}
console.log("Sum of numbers:", sum);

// 4. Check if a number is even or odd
function isEven(number) {
  return number % 2 === 0;
}

const checkNumber = 10;

if (isEven(checkNumber)) {
  console.log(checkNumber + " is an Even number");
} else {
  console.log(checkNumber + " is an Odd number");
}
