const btn = document.getElementById("btn");

btn.addEventListener("click", async () => {

  let [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  chrome.scripting.executeScript({
    target: { tabId: tab.id },

    func: () => {
      document.body.style.backgroundColor = "brown";
    }
  });

});