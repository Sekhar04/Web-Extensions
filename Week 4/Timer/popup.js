const startBtn =
  document.getElementById("startBtn");

const timerText =
  document.getElementById("timer");


// START TIMER
startBtn.addEventListener("click", () => {

  const endTime =
    Date.now() + 60000;

  chrome.storage.local.set({
    timerEnd: endTime
  });

});


// UPDATE TIMER FUNCTION
function updateTimer() {

  chrome.storage.local.get(
    ["timerEnd"],
    (result) => {

      if (!result.timerEnd) {

        timerText.innerText = "--";
        return;

      }

      const remaining =
        Math.floor(
          (result.timerEnd - Date.now()) / 1000
        );

      if (remaining <= 0) {

        timerText.innerText = "Done";

      } else {

        timerText.innerText = remaining;

      }

    }
  );

}


// RUN IMMEDIATELY
updateTimer();


// RUN EVERY SECOND
setInterval(updateTimer, 1000);