// REMOVE OLD POPUP
function removePopup() {

  const oldPopup =
    document.getElementById(
      "copy-popup"
    );

  if (oldPopup) {
    oldPopup.remove();
  }

}


// DETECT TEXT SELECTION
document.addEventListener(
  "selectionchange",
  () => {

    removePopup();

    const selectedText =
      window
        .getSelection()
        .toString()
        .trim();

    // NOTHING SELECTED
    if (!selectedText) return;

    // GET POSITION
    const selection =
      window.getSelection();

    const range =
      selection.getRangeAt(0);

    const rect =
      range.getBoundingClientRect();

    // CREATE POPUP
    const popup =
      document.createElement("div");

    popup.id =
      "copy-popup";

    popup.innerHTML = `
      <button id="copyBtn">
        Copy Text
      </button>
    `;

    // STYLE POPUP
    popup.style.position =
      "fixed";

    popup.style.top =
      rect.bottom + 10 + "px";

    popup.style.left =
      rect.left + "px";

    popup.style.background =
      "#222";

    popup.style.padding =
      "10px";

    popup.style.borderRadius =
      "8px";

    popup.style.zIndex =
      "999999";

    // ADD TO PAGE
    document.body.appendChild(
      popup
    );

    // COPY BUTTON
    document
      .getElementById("copyBtn")
      .addEventListener(
        "click",
        async (event) => {

          event.stopPropagation();

          // COPY TEXT
          await navigator.clipboard.writeText(
            selectedText
          );

          // CHANGE BUTTON TEXT
          event.target.innerText =
            "Copied!";

        }
      );

  }
);