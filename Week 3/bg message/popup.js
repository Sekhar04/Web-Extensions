const sendBtn = document.getElementById("sendBtn");

sendBtn.addEventListener("click", () => {

  chrome.runtime.sendMessage({
    text: "Hello from popup!"
  });

});