const button = document.getElementById("btn");
const input = document.getElementById("textInput");
const message = document.getElementById("message");

button.addEventListener("click", () => {
  message.innerText = "You typed: " + input.value;
});
