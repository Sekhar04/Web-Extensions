const toggleBtn = document.getElementById("toggleBtn");
const statusText = document.getElementById("status");


// LOAD SAVED STATE
chrome.storage.local.get(["darkMode"], (result) => {

  if (result.darkMode) {
    statusText.innerText = "Dark Mode: ON";
  } else {
    statusText.innerText = "Dark Mode: OFF";
  }

});


// BUTTON CLICK
toggleBtn.addEventListener("click", async () => {

  // GET CURRENT STATE
  chrome.storage.local.get(["darkMode"], async (result) => {

    let isDark = result.darkMode;

    let [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true
    });

    // TURN OFF
    if (isDark) {

      chrome.scripting.executeScript({

        target: { tabId: tab.id },

        func: () => {
          document.body.style.backgroundColor = "";
          document.body.style.color = "";
          document.body.style.fontSize = "";
        }

      });

      chrome.storage.local.set({
        darkMode: false
      });

      statusText.innerText = "Dark Mode: OFF";

    } else {

      // TURN ON
      chrome.scripting.executeScript({

        target: { tabId: tab.id },

        func: () => {
          document.body.style.backgroundColor = "black";
          document.body.style.color = "white";
          document.body.style.fontSize = "20px";
        }

      });

      chrome.storage.local.set({
        darkMode: true
      });

      statusText.innerText = "Dark Mode: ON";
    }

  });

});