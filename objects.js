// Objects in JavaScript

const person = {
    name: 'Marcio',
    age: 30,
    city: 'Florianópolis',
    hobies: ['programar', 'jogar', 'viajar'],
};

const namePerson = person.name;
const agePerson = person.age;
const cityPerson = person.city;
const hobiesPerson = person.hobies;

console.log(namePerson);
console.log(agePerson);
console.log(cityPerson);
console.log(hobiesPerson);

console.log(person.hobies[1]);

// Destructuring Assignment
const {name: Nome, age: Idade, city: Cidade, hobies: Hobbies} = person;
console.log(Nome);
console.log(Idade);
console.log(Cidade);
console.log(Hobbies);

person.pet = {'name': 'Rex', 'species': 'dog'};
console.log(person);

console.log(person.pet.name);

const todos = [
    {id: 1, task: 'Estudar JavaScript', completed: true},
    {id: 2, task: 'Fazer exercícios', completed: false},
    {id: 3, task: 'Ler documentação', completed: true},
];

console.log(todos[1].task);

const descriptiontodos = todos.map(todo => `${todo.task} - ${todo.completed ? 'Concluído' : 'Pendente'}`);
console.log(descriptiontodos);

const accessOneTodos = todos[2].task;
console.log(accessOneTodos);

// MDN Web Docs - Object: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object
// MDN Web Docs - Array: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
// MDN Web Docs - Destructuring Assignment: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment



