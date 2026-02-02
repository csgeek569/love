const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const quote = document.getElementById("quote");
const music = document.getElementById("bgMusic");

const quotes = [
  "You are my favorite notification ❤️",
  "With you, every day feels like Valentine’s Day 💕",
  "I choose you. Today, tomorrow, always 💖",
  "My heart just said YES before you did 💘"
];

yesBtn.addEventListener("click", () => {
  music.play();
  quote.classList.remove("hidden");
  quote.textContent = quotes[Math.floor(Math.random() * quotes.length)];
});

noBtn.addEventListener("mouseover", moveNoBtn);
noBtn.addEventListener("click", moveNoBtn);

function moveNoBtn() {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}
