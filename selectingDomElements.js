// Selecting DOM Elements

const addUsertext = document.getElementById("add-user");
console.log(addUsertext);
addUsertext.textContent = "Adicionar Usuário";

const addUsertext2 = document.querySelector("#add-user");
console.log(addUsertext2);
addUsertext2.textContent = "Adicionar Usuário";

const addUsertext3 = document.querySelector(".container #add-user");
console.log(addUsertext3);

// Selecting Multiple DOM Elements
const listItems = document.getElementsByClassName("list-item");
console.log(listItems);

const listItems2 = document.querySelectorAll(".list-item");
console.log(listItems2);

const allItens = document.getElementsByTagName("li");
console.log(allItens);

// Manipulating DOM Elements
const items = document.querySelector(".items");
items.firstElementChild.remove();

items.children[1].textContent = "Item Dois";

// firstItem.remove(); // remove element from the DOM

const button = document.querySelector(".btn");
button.style.backgraund = "red";
button.color = "blue";

//

const submitButtom = document.querySelector("#submit-button");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const myForm = document.querySelector("#my-form");

submitButtom.addEventListener("click", function (event) {
  event.preventDefault();

  console.log(event);
  console.log("Clicked!");

  const nameValue = nameInput.value;
  const emailValue = emailInput.value;

  if (nameValue === "" || emailValue === "") {
    return alert("Please fill out all the fail");
  }

  myForm.style.backgraund = "red";
});

nameInput.addEventListener("change", function (e) {
  console.log(e.target.value);
});

// MDN Event https://developer.mozilla.org/en-US/docs/Web/API/Event
