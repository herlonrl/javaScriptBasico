const x = ""; // FALSE
console.log(!!x);

if (x) {
  console.log("x is truthy");
} else {
  console.log("x is falsy");
}

const y = "Hello"; // TRUE
console.log(!!y);
console.log(!y);

const a = null; // FALSE
console.log(!!a);

const b = undefined; // FALSE
console.log(!!b);

const c = 0; // FALSE
console.log(!!c);
console.log(!c);

const list = []; // TRUE
console.log(!!list);
console.log(!list);

if (list) {
  console.log("list is truthy");
} else {
  console.log("list is falsy");
}

if (list.length > 0) {
  console.log("list has items");
} else {
  console.log("list is empty");
}

const obj = {}; // TRUE
console.log(!!obj);

// ! is the logical NOT operator, it negates the truthiness of a value.
console.log(!obj); // false, because obj is truthy
// !! is a common pattern to convert a value to its boolean equivalent. The first ! negates the value, and the second ! negates it back to its original truthiness.
console.log(!!obj); // true, because obj is truthy

// In JavaScript, the following values are considered falsy:
// - false
// - 0 (zero)
// - '' (empty string)
// - null
// - undefined
// - NaN (Not a Number)

// All other values are considered truthy, including:
// - true
// - Any non-zero number (e.g., 1, -1, 3.14)
// - Any non-empty string (e.g., "hello", "0")
// - Objects (e.g., {}, [])
