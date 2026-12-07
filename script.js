const themeBtn = document.getElementById("themeBtn");
const greetBtn = document.getElementById("greetBtn");
const message = document.getElementById("message");

let clickCount = 0;

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

greetBtn.addEventListener("click", () => {
  clickCount += 1;
  message.textContent = `JavaScript is working! Button clicked ${clickCount} time(s).`;
});