const reloadBtn = document.getElementById("reloadBtn");
const openBtn = document.getElementById("openBtn");


// RELOAD CURRENT TAB
reloadBtn.addEventListener("click", async () => {

  let [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  chrome.tabs.reload(tab.id);

});


// OPEN NEW TAB
openBtn.addEventListener("click", () => {

  chrome.tabs.create({
    url: "https://www.youtube.com"
  });

});