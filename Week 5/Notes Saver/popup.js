const notes =
  document.getElementById("notes");

const saveBtn =
  document.getElementById("saveBtn");

const status =
  document.getElementById("status");


// LOAD SAVED NOTES
chrome.storage.local.get(
  ["savedNotes"],
  (result) => {

    if (result.savedNotes) {

      notes.value =
        result.savedNotes;

    }

  }
);


// SAVE NOTES
saveBtn.addEventListener(
  "click",
  () => {

    chrome.storage.local.set({

      savedNotes: notes.value

    });

    status.innerText =
      "Notes Saved!";

  }
);