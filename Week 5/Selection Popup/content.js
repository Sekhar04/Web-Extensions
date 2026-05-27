// REMOVE OLD POPUP
function removePopup() {

  const oldPopup =
    document.getElementById(
      "my-selection-popup"
    );

  if (oldPopup) {
    oldPopup.remove();
  }

}


// WHEN USER RELEASES MOUSE
document.addEventListener(
  "mouseup",
  (event) => {

    removePopup();

    // GET SELECTED TEXT
    const selectedText =
      window.getSelection().toString();

    // IF NOTHING SELECTED
    if (!selectedText) return;

    // CREATE POPUP
    const popup =
      document.createElement("div");

    popup.id =
      "my-selection-popup";

    popup.innerText =
      "Selected: " + selectedText;

    // STYLE POPUP
    popup.style.position =
      "absolute";

    popup.style.top =
      event.pageY + 10 + "px";

    popup.style.left =
      event.pageX + "px";

    popup.style.background =
      "#222";

    popup.style.color =
      "white";

    popup.style.padding =
      "10px";

    popup.style.borderRadius =
      "8px";

    popup.style.zIndex =
      "999999";

    popup.style.fontFamily =
      "Arial";

    popup.style.boxShadow =
      "0 2px 10px rgba(0,0,0,0.3)";

    // ADD TO PAGE
    document.body.appendChild(
      popup
    );

  }
);