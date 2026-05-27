// REMOVE OLD POPUP
function removePopup() {

  const oldPopup =
    document.getElementById(
      "search-popup"
    );

  if (oldPopup) {
    oldPopup.remove();
  }

}


// WAIT FOR TEXT SELECTION
document.addEventListener(
  "selectionchange",
  () => {

    removePopup();

    const selectedText =
      window.getSelection().toString().trim();

    // NOTHING SELECTED
    if (!selectedText) return;

    // GET SELECTION POSITION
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
      "search-popup";

    popup.innerHTML = `
      <button id="searchBtn">
        Search Google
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

    // BUTTON CLICK
    document
      .getElementById("searchBtn")
      .addEventListener(
        "click",
        (event) => {

          // STOP EVENT
          event.stopPropagation();

          const googleUrl =
            "https://www.google.com/search?q=" +
            encodeURIComponent(
              selectedText
            );

          window.open(
            googleUrl,
            "_blank"
          );

        }
      );

  }
);