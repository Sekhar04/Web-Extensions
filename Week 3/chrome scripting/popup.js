const injectBtn = document.getElementById("injectBtn");

injectBtn.addEventListener("click", async () => {

  // GET CURRENT TAB
  let [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });


  // INJECT CODE INTO PAGE
  chrome.scripting.executeScript({

    target: {
      tabId: tab.id
    },

    func: () => {

      alert("Hello from extension!");

    }

  });

});