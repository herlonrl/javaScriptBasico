const todos = [
  { id: 1, task: "Estudar JavaScript", completed: true },
  { id: 2, task: "Fazer exercícios", completed: false },
  { id: 3, task: "Ler documentação", completed: true },
];

const todosJSON = JSON.stringify(todos);
console.log(todosJSON);

const todosListed = JSON.parse(todosJSON);
console.log(todosListed);

// MDN Web Docs - JSON: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON
