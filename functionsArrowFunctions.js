function sum(a, b) {
  return console.log(a + b);
}

sum(5, 10);

function multiply(a, b) {
  return a * b;
}

const result = multiply(5, 10);
console.log(result);

function sumAndMultiply(a, b = 10) {
  const sum = a + b;
  const product = a * b;
  return { sum, product };
}

const result2 = sumAndMultiply(5);
console.log(result2);

const result3 = sumAndMultiply(5, 20);
console.log(result3);

// Arrow function
const sumArrow = (a, b) => a + b;
console.log(sumArrow(5, 10));

const sumAndMultiplyArrow = (a, b = 10) => {
  const sum = a + b;
  const product = a * b;
  return { sum, product };
};

const result4 = sumAndMultiplyArrow(5);
console.log(result4);

// Function with rest parameters
function sumAll(...numbers) {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}

const total = sumAll(1, 2, 3, 4, 5);
console.log(total);

// MDN Web Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions
