const bgMusic = document.getElementById("bgMusic");
const playBtn = document.getElementById("playBtn");

playBtn.addEventListener("click", function() {
  if (bgMusic.paused) {
    bgMusic.play();
    // This changes the text and adds the dark color from your CSS
    playBtn.innerText = "⏸ Pause Our Song";
    playBtn.classList.add("playing");
  } else {
    bgMusic.pause();
    // This changes the text back and returns the button to pink
    playBtn.innerText = "🎵 Play Our Song";
    playBtn.classList.remove("playing");
  }
});
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  const emojis = ["💖","❤️","💕","💓"];
  heart.innerText = emojis[Math.floor(Math.random() * emojis.length)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";
  heart.style.animationDuration = (Math.random() * 3 + 4) + "s";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}

const cards = document.querySelectorAll(".card");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
});
cards.forEach(card => observer.observe(card));
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  document.querySelectorAll(".heart").forEach(heart => {
    // Use translateY with an extra offset instead of overwriting the animation
    heart.style.transform = `translateY(${scrollY * 0.3}px) scale(1)`;
  });
});
