// Strings

const message = "Olá, mundo!";

message.length;
console.log(message.length);

const firstName = "John";
const lastName = "Doe";

console.log("Meu nome é " + firstName + " " + lastName);
console.log(`Meu nome é ${firstName.toUpperCase()} ${lastName.toLowerCase()}`);

const names = "John,Jane,Bob,Alice";
console.log(names.split(","));

// MDN Web Docs - String: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String

// Numeros

const number = 10;
console.log(number + 10);
console.log(number - 5);
console.log(number * 2);
console.log(number / 2);
console.log(number % 3);
console.log(number ** 2);

console.log(number.toString());

console.log(typeof number);
console.log(typeof number.toString());

// MDN Web Docs - Number: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number

// Boolean

const isJavaScriptFun = true;
const isCoffeeGood = false;

console.log(isJavaScriptFun);
console.log(isCoffeeGood);

// MDN Web Docs - Boolean: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean

// Null e Undefined

let undefinedVariable;
console.log(undefinedVariable);

const nullVariable = null;
console.log(nullVariable);

// MDN Web Docs - Null: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Null
// MDN Web Docs - Undefined: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Undefined

// Listas (Arrays)

const fruits = ["Apple", "Banana", "Cherry"];
console.log(fruits);
console.log(fruits[0]);
console.log(fruits.length);

// MDN Web Docs - Array: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array

// Objetos

const person = {
  name: "John",
  age: 30,
  isStudent: false,
};

console.log(person);
console.log(person.name);
console.log(person.age);

// MDN Web Docs - Object: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object
