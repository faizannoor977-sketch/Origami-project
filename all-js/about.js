// const themeToggle = document.getElementById("themeToggle");

// themeToggle.addEventListener("click", () => {
//   document.body.classList.toggle("dark-mode");

//   // icon change
//   if (document.body.classList.contains("dark-mode")) {
//     themeToggle.textContent = "☀️";
//   } else {
//     themeToggle.textContent = "🌙";
//   }
// });

/* =====================
   DARK MODE
===================== */
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  themeToggle.textContent =
    document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});


/* =====================
   NAVBAR SHADOW
===================== */
window.addEventListener("scroll", () => {
  const nav = document.querySelector(".navbar");
  nav.classList.toggle("scrolled", window.scrollY > 30);
});


/* =====================
   SOFT FADE-UP SECTIONS
===================== */
const faders = document.querySelectorAll(".fade-up");

function showOnScroll() {
  const trigger = window.innerHeight - 80;

  faders.forEach(el => {
    if (el.getBoundingClientRect().top < trigger) {
      el.classList.add("show");
    }
  });
}

window.addEventListener("scroll", showOnScroll);
window.addEventListener("load", showOnScroll);
