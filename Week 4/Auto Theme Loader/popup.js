const themeSelect =
  document.getElementById("themeSelect");

const saveBtn =
  document.getElementById("saveBtn");


// LOAD SAVED THEME
chrome.storage.local.get(
  ["theme"],
  (result) => {

    if (result.theme) {

      themeSelect.value =
        result.theme;

    }

  }
);


// SAVE THEME
saveBtn.addEventListener("click", () => {

  chrome.storage.local.set({

    theme: themeSelect.value

  });

});