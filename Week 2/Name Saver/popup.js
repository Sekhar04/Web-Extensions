const input = document.getElementById("nameInput");
const saveBtn = document.getElementById("saveBtn");
const savedText = document.getElementById("savedText");


// SAVE DATA
saveBtn.addEventListener("click", () => {

  let name = input.value;

  chrome.storage.local.set({
    username: name
  });

  savedText.innerText = "Name Saved!";
});


// LOAD SAVED DATA
chrome.storage.local.get(["username"], (result) => {

  if (result.username) {
    savedText.innerText =
      "Saved Name: " + result.username;
  }

});