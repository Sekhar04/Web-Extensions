const bigFontBtn = document.getElementById("bigFontBtn");
const redTextBtn = document.getElementById("redTextBtn");
const resetBtn = document.getElementById("resetBtn");


// BIG FONT
bigFontBtn.addEventListener("click", async () => {

    let [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    chrome.scripting.executeScript({

        target: { tabId: tab.id },

        func: () => {
            document.querySelectorAll("*").forEach((element) => {
                element.style.fontSize = "22px";
            });
        }

    });

});


// RED TEXT
redTextBtn.addEventListener("click", async () => {

    let [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    chrome.scripting.executeScript({

        target: { tabId: tab.id },

        func: () => {
            document.querySelectorAll("*").forEach((element) => {
                element.style.color = "red";
            });
        }

    });

});


// RESET
resetBtn.addEventListener("click", async () => {

    let [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    chrome.scripting.executeScript({

        target: { tabId: tab.id },

        func: () => {
            
            document.querySelectorAll("*").forEach((element) => {
                element.style.color = "";
                element.style.fontSize = "";
            });
        }
    });

});