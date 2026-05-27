const quotes = [
  "Believe in yourself!",
  "You are capable of amazing things.",
  "Every day is a second chance.",
  "Push yourself, no one else will do it for you.",
  "Success is not final; failure is not fatal.",
  "Dream big and dare to fail.",
  "Stay focused and never give up."
];

const quoteText = document.getElementById("quote");
const btn = document.getElementById("newQuoteBtn");

// show random quote
btn.addEventListener("click", () => {
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteText.innerText = randomQuote;
});
