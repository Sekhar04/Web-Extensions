const darkBtn = document.getElementById("darkBtn");

darkBtn.addEventListener("click", async () => {

  let [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  chrome.scripting.insertCSS({

    target: {
      tabId: tab.id
    },

    files: ["dark.css"]

  });

});