const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const submitButton = document.querySelector("#submit-button");

const errorMassage = document.querySelector(".msg");

const items = document.querySelector(".items");

submitButton.addEventListener("click", (e) => {
  e.preventDefault();

  const nameValue = nameInput.value;
  const emailValue = emailInput.value;

  if (nameValue === "" || emailValue === "") {
    errorMassage.textContent = "Please fill out the fields!";
    errorMassage.classList = "error";

    setTimeout(() => {
      errorMassage.textContent = "";
      errorMassage.classList = "";
    }, 3000);
    return;
  }

  const li = document.createElement("li");
  li.className = "item";
  li.innerHTML = `Nome: ${nameValue}, Email: ${emailValue}`;

  items.appendChild(li);

  nameInput.value = "";
  emailInput.value = "";
});

// NDM
