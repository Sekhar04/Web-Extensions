// CREATE MENU WHEN EXTENSION INSTALLS
chrome.runtime.onInstalled.addListener(() => {

  chrome.contextMenus.create({

    id: "searchYouTube",

    title: "Search on YouTube",

    contexts: ["selection"]

  });

  chrome.contextMenus.create({

    id: "searchChatGPT",

    title: "Search on ChatGPT",

    contexts: ["selection"]

  });

});


// WHEN MENU ITEM IS CLICKED
chrome.contextMenus.onClicked.addListener(
  (info) => {

    // CHECK MENU ID
    if (info.menuItemId === "searchYouTube") {

      // SELECTED TEXT
      let selectedText = info.selectionText;

      // OPEN YOUTUBE SEARCH
      chrome.tabs.create({

        url:
          "https://www.youtube.com/search?q=" +
          encodeURIComponent(selectedText)

      });

    } else if (info.menuItemId === "searchChatGPT") {

      // SELECTED TEXT
      let selectedText = info.selectionText;

      // OPEN CHATGPT SEARCH
      chrome.tabs.create({

        url:
          "https://chatgpt.com/?q=" +
          encodeURIComponent(selectedText)

      });

    }

  }
);