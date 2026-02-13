$(document).ready(function () {

  // Page load pe theme check
  if (localStorage.getItem("theme") === "dark") {
    $("body").addClass("dark-mode");
    $("#themeToggle").text("☀️");
  }

  $("#themeToggle").click(function () {
    $("body").toggleClass("dark-mode");

    if ($("body").hasClass("dark-mode")) {
      $(this).text("☀️");
      localStorage.setItem("theme", "dark");
    } else {
      $(this).text("🌙");
      localStorage.setItem("theme", "light");
    }
  });

});



/* =========================
   FOOTER PARTICLES SCRIPT
========================= */
const starContainer = document.querySelector(".footer-particles");

if (starContainer) {
  for (let i = 0; i < 40; i++) {
    const star = document.createElement("span");

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDuration = 8 + Math.random() * 8 + "s";
    star.style.opacity = Math.random();

    starContainer.appendChild(star);
  }
}



