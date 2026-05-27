const jokeBtn =
  document.getElementById("jokeBtn");

const jokeDiv =
  document.getElementById("joke");


// BUTTON CLICK
jokeBtn.addEventListener(
  "click",
  async () => {

    jokeDiv.innerText =
      "Loading...";

    // FETCH API
    const response =
      await fetch(
        "https://official-joke-api.appspot.com/random_joke"
      );

    // CONVERT TO JSON
    const data =
      await response.json();

    // SHOW JOKE
    jokeDiv.innerText =
      data.setup +
      "\n\n" +
      data.punchline;

  }
);