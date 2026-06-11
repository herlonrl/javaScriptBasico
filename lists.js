// Lists (Arrays) in JavaScript

const names = ["John", "Jane", "Doe", 10, false, null, undefined];
console.log(names);
console.log(names[1]);
console.log(names.length);

names.push("Alice");
console.log(names);

names.unshift(450);
console.log(names);

names.pop();
console.log(names);

names[7] = "Bob";
console.log(names);

console.log(names[4]);
console.log(names.indexOf("Jane"));

const sortedNames = names.sort();
console.log(sortedNames);
console.log(names.length);

const namesIsArray = Array.isArray(names);
console.log(namesIsArray);

// MDN Web Docs - Array: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
