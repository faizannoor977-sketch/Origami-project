
  document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("confetti-container");
    const colors = ["#ff9800", "#ff5722", "#4caf50", "#03a9f4", "#e91e63"];

    for (let i = 0; i < 40; i++) {
      const bubble = document.createElement("div");
      bubble.classList.add("confetti");

      bubble.style.left = Math.random() * 100 + "vw";
      bubble.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      bubble.style.animationDuration = 3 + Math.random() * 3 + "s";
      bubble.style.width = bubble.style.height = 8 + Math.random() * 8 + "px";
      bubble.style.borderRadius = "50%"; // bubble look

      container.appendChild(bubble);

      // remove after animation
      setTimeout(() => {
        bubble.remove();
      }, 6000);
    }
  });



/* =========================
   FOOTER BALLOONS SCRIPT
========================= */

const balloonContainer = document.querySelector(".footer-particles");

const colors = [
  "#ff595e", "#ffca3a", "#8ac926",
  "#1982c4", "#ff99c8"
];

for (let i = 0; i < 20; i++) {
  const balloon = document.createElement("span");

  balloon.style.left = Math.random() * 100 + "%";
  balloon.style.top = Math.random() * 100 + "%";
  balloon.style.animationDuration = 7 + Math.random() * 6 + "s";
  balloon.style.background =
    colors[Math.floor(Math.random() * colors.length)];

  balloonContainer.appendChild(balloon);
}



