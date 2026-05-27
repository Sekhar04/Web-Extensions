const closeCurrentBtn =
  document.getElementById("closeCurrentBtn");

const closeYoutubeBtn =
  document.getElementById("closeYoutubeBtn");

const closeGoogleBtn =
  document.getElementById("closeGoogleBtn");


// CLOSE CURRENT TAB
closeCurrentBtn.addEventListener("click", async () => {

  let [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  chrome.tabs.remove(tab.id);

});


// CLOSE YOUTUBE TABS
closeYoutubeBtn.addEventListener("click", () => {

  chrome.tabs.query({}, (tabs) => {

    tabs.forEach((tab) => {

      if (
        tab.url &&
        tab.url.includes("youtube.com")
      ) {

        chrome.tabs.remove(tab.id);

      }

    });

  });

});


// CLOSE GOOGLE TABS
closeGoogleBtn.addEventListener("click", () => {

  chrome.tabs.query({}, (tabs) => {

    tabs.forEach((tab) => {

      if (
        tab.url &&
        tab.url.includes("google.com")
      ) {

        chrome.tabs.remove(tab.id);

      }

    });

  });

});