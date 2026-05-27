const notifyBtn =
  document.getElementById("notifyBtn");

notifyBtn.addEventListener("click", () => {

  chrome.runtime.sendMessage({
    action: "showNotification"
  });

});