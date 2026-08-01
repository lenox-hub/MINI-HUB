const quotes = [

"Believe in yourself and all that you are.",

"Success comes to those who never give up.",

"Dream big. Start small. Act now.",

"Hard work beats talent when talent doesn't work hard.",

"Learning never exhausts the mind.",

"Your future is created by what you do today.",

"Every day is another opportunity to improve."

];

function generateQuote(){

const randomIndex = Math.floor(Math.random() * quotes.length);

document.getElementById("quote").textContent = quotes[randomIndex];

}