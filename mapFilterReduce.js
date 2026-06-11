// Map, Filter, Reduce

const numbers = [1, 2, 3, 4, 5];

const numbersMultipliedByTwo = numbers.map(function (num) {
  return num * 2;
});
console.log(numbersMultipliedByTwo);

const numbersMultipliedByThree = numbers.map((num) => num * 3);
console.log(numbersMultipliedByThree);


const ages = [18, 22, 15, 30, 25];

const adults = ages.filter(function (age) {
  return age >= 18;
});
console.log(adults);

const adultsArrow = ages.filter((age) => age <= 18);
console.log(adultsArrow);

const evenAges = ages.filter((age) => age % 2 === 0);
console.log(evenAges);


const sumOfAges = ages.reduce(function (accumulator, currentValue) {
  return accumulator + currentValue;
}, 0);
console.log(sumOfAges);

const sumOfAgesArrow = ages.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log(sumOfAgesArrow);

// Chaining Map, Filter, Reduce

const numbersChained = [1, 2, 3, 4, 5]
  .map((num) => num * 2)
  .filter((num) => num > 5)
  .reduce((accumulator, currentValue) => accumulator + currentValue, 0);

console.log(numbersChained);