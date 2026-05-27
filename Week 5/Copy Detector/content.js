// DETECT COPY EVENT
document.addEventListener(
  "copy",
  () => {
    alert(
      "You copied some text!"
    );

    // GET SELECTED TEXT
    const selectedText =
      window.getSelection().toString();

    console.log(
      "Copied text:",
      selectedText
    );

  }
);