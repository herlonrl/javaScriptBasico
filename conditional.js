const sum = 1 + 2;

if (sum === 2) {
  console.log("The sum is 2!");
} else {
  console.log("The sum is incorrect.");
}

if (sum === 3) {
  console.log("The sum is 3!");
} else if (sum === 4) {
  console.log("The sum is incorrect.");
} else {
  console.log("The sum is something else.");
}

const sum2 = 2 + 2;
const sum3 = 3 + 3;

if (sum2 === 4 && sum3 === 6) {
  console.log("Both sums are correct!");
} else {
  console.log("At least one of the sums is incorrect.");
}

if (sum2 === 4 || sum3 === 5) {
  console.log("At least one of the sums is correct!");
} else {
  console.log("Both sums are incorrect.");
}

let number;

if (sum === 3) {
  number = 10;
} else {
  number = 20;
}

console.log(number);

let number2 = sum === 3 ? 10 : 20;

console.log(number2);

const car = "Mercedes";

switch (car) {
  case "BMW":
    console.log("The car is a BMW.");
    break;
  case "Mercedes":
    console.log("The car is a Mercedes.");
    break;
  case "Audi":
    console.log("The car is an Audi.");
    break;
  default:
    console.log("The car is something else.");
}

// MDN Web Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else
