chrome.commands.onCommand.addListener(
  async (command) => {

    // CHECK WHICH COMMAND
    if (command === "change-background") {

      // GET CURRENT TAB
      let [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
      });

      // INJECT CODE
      chrome.scripting.executeScript({

        target: {
          tabId: tab.id
        },

        func: () => {

          document.body.style.backgroundColor =
            "lightgreen";

        }

      });

    }

  }
);