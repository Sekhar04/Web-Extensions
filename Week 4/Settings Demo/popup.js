const themeSelect =
  document.getElementById("themeSelect");

const saveBtn =
  document.getElementById("saveBtn");

const status =
  document.getElementById("status");


// LOAD SAVED SETTINGS
chrome.storage.local.get(
  ["theme"],
  (result) => {

    if (result.theme) {

      themeSelect.value =
        result.theme;

    }

  }
);


// SAVE SETTINGS
saveBtn.addEventListener("click", () => {

  const selectedTheme =
    themeSelect.value;

  chrome.storage.local.set({

    theme: selectedTheme

  });

  status.innerText =
    "Settings Saved!";

});