// CHECK TIMER EVERY SECOND
setInterval(() => {

  chrome.storage.local.get(
    ["timerEnd"],
    (result) => {

      if (!result.timerEnd) return;

      const remaining =
        result.timerEnd - Date.now();

      // TIMER FINISHED
      if (remaining <= 0) {

        chrome.notifications.create({

          type: "basic",

          iconUrl: "icon.png",

          title: "Timer Finished",

          message:
            "Your countdown is complete 🎉"

        });

        // REMOVE TIMER
        chrome.storage.local.remove(
          "timerEnd"
        );

      }

    }
  );

}, 1000);