chrome.runtime.onMessage.addListener(
  (message) => {

    if (
      message.action === "showNotification"
    ) {

      chrome.notifications.create({

        type: "basic",

        iconUrl: "icon.png",

        title: "Extension Notification",

        message:
          "Notification is Working! 🎉"

      });

    }

  }
);