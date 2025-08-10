const quoteText = document.querySelector(".quote")
const quoteBtn = document.querySelector("button")
  const authorName = document.querySelector(".name")



// Fetch and display a random quote
function randomQuote() {
  quoteBtn.classList.add("loading");
  quoteBtn.innerText = "Loading Quote...";
  fetch("http://api.quotable.io/random").then(response => response.json()).then(result => {
    quoteText.innerText = result.content;
    authorName.innerText = result.author;
    quoteBtn.classList.remove("loading");
    quoteBtn.innerText = "New Quote";
  });
}

quoteBtn.addEventListener("click", randomQuote);