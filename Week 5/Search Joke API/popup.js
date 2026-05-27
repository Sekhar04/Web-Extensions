const searchInput =
  document.getElementById("searchInput");

const searchBtn =
  document.getElementById("searchBtn");

const result =
  document.getElementById("result");


// BUTTON CLICK
searchBtn.addEventListener(
  "click",
  async () => {

    const query =
      searchInput.value.trim();

    if (!query) {

      result.innerText =
        "Please enter something";

      return;

    }

    result.innerText =
      "Loading...";

    try {

      // FETCH JOKE
      const response =
        await fetch(
          `https://v2.jokeapi.dev/joke/${query}?type=single`
        );

      const data =
        await response.json();

      // SHOW RESULT
      if (data.joke) {

        result.innerText =
          data.joke;

      } else {

        result.innerText =
          "No joke found";

      }

    } catch (error) {

      result.innerText =
        "Error fetching joke";

    }

  }
);