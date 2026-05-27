const toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click", async () => {

  let [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  chrome.scripting.executeScript({

    target: { tabId: tab.id },

    func: () => {

      // CHECK IF DARK MODE EXISTS
      if (document.body.dataset.darkMode === "on") {

        // TURN OFF
        document.body.style.backgroundColor = "";
        document.body.style.color = "";

        document.body.dataset.darkMode = "off";

      } else {
        document.documentElement.style.backgroundColor = "black";
        document.body.style.backgroundColor = "black";

        document.documentElement.style.color = "white";
        document.body.style.color = "white";
        document.body.dataset.darkMode = "on";
      }

    }

  });

});