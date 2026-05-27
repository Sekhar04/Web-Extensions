// LOAD SAVED THEME
chrome.storage.local.get(
  ["theme"],
  (result) => {

    const theme = result.theme;

    // DARK
    if (theme === "dark") {

      document.body.style.background =
        "#111";

      document.body.style.color =
        "white";

    }

    // BLUE
    else if (theme === "blue") {

      document.body.style.background =
        "#0b3d91";

      document.body.style.color =
        "white";

    }

    // LIGHT
    else {

      document.body.style.background =
        "white";

      document.body.style.color =
        "black";

    }

  }
);