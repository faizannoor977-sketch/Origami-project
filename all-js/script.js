$(document).ready(function () {
  




  /* ========================================
     ⬆ BACK TO TOP BUTTON
  ======================================== */
  $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
      $("#topBtn").fadeIn();
    } else {
      $("#topBtn").fadeOut();
    }
  });

  $("#topBtn").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 600);
  });

  /* ========================================
     🌙 DARK / LIGHT MODE TOGGLE
  ======================================== */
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

  /* ========================================
     🖼 MODAL FOR CARDS
  ======================================== */
  const modal = document.getElementById('origamiModal');
  modal.addEventListener('show.bs.modal', function (event) {
    const button = event.relatedTarget;
    document.getElementById('modalTitle').textContent = button.getAttribute('data-title');
    document.getElementById('modalImg').src = button.getAttribute('data-img');
    document.getElementById('modalDesc').textContent = button.getAttribute('data-desc');
  });

});









// ================= ANTIGRAVITY FLOATING CARDS =================

gsap.utils.toArray(".card").forEach((card, i) => {

  gsap.to(card, {
    y: -15,                 // upar float
    x: i % 2 === 0 ? 5 : -5, // halki side movement
    duration: 3 + Math.random() * 2,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    delay: i * 0.15
  });

});

// ================= ANTIGRAVITY close =================





// Background mein 20 chote triangles banana
for (let i = 0; i < 20; i++) {
    $('<div class="paper-scrap"></div>').appendTo('body');
}

// Unhe random jagah par aur random speed se urana
$(".paper-scrap").each(function() {
    gsap.set(this, {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        rotation: Math.random() * 360
    });
    
    gsap.to(this, {
        duration: 10 + Math.random() * 20,
        x: "+=" + (Math.random() * 200 - 100),
        y: "+=" + (Math.random() * 200 - 100),
        rotation: "+=360",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });
});






/* =========================
   INDEX PARTICLES SCRIPT
========================= */

const heroParticles = document.querySelector(".hero-particles");

for (let i = 0; i < 40; i++) {
  const dot = document.createElement("span");

  dot.style.left = Math.random() * 100 + "%";
  dot.style.top = Math.random() * 100 + "%";
  dot.style.animationDuration = 10 + Math.random() * 10 + "s";
  dot.style.opacity = Math.random();

  heroParticles.appendChild(dot);
}


// ================= SEARCH + ENTER + NO RESULT (SCROLL FIXED) =================
function performSearch(scroll = false) {
  let value = $("#searchInput").val().toLowerCase();
  let firstMatch = null;
  let found = false;

  $(".search-card").each(function () {
    let title = $(this).find(".card-title").text().toLowerCase();

    if (title.includes(value)) {
      $(this).show();
      found = true;
      if (!firstMatch) firstMatch = $(this);
    } else {
      $(this).hide();
    }
  });

  // No result message
  if (!found) {
    $("#noResult").fadeIn();
  } else {
    $("#noResult").fadeOut();
  }

  // ===== SCROLL LOGIC =====
  if (scroll) {
    if (firstMatch) {
      // result mila → us par scroll
      $("html, body").animate(
        { scrollTop: firstMatch.offset().top - 100 },
        600
      );
    } else {
      // ❌ no result → noResult message par scroll
      $("html, body").animate(
        { scrollTop: $("#noResult").offset().top - 100 },
        600
      );
    }
  }
}

// typing + enter
$("#searchInput").on("keyup", function (e) {
  if (e.key === "Enter") {
    performSearch(true);
  } else {
    performSearch(false);
  }
});

// 🔍 icon click
$("#searchBtn").on("click", function () {
  performSearch(true);
});


// Clear search button
$("#clearSearch").on("click", function () {
  $("#searchInput").val("");
  $(".search-card").show();
  $("#noResult").fadeOut();
});













$(document).ready(function() {
    // 1. Navbar aur Logo animation
    gsap.from(".navbar", { duration: 1, y: -50, opacity: 0, ease: "bounce" });

    // 2. Main Content Animation (Fade in and Slide up)
    gsap.to(".hero-content, .carousel, .paragraph", {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.3, // Ek ke baad ek ayenge
        ease: "power2.out"
    });

    // 3. Category Cards Animation
    gsap.to(".category-card", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        delay: 0.5,
        ease: "back.out(1.7)"
    });

    // 4. Products/Origami Cards Animation (Scroll Trigger jaisa effect)
    // Ye tab active hoga jab user thoda scroll karega ya load pe hi dikh jayega
    gsap.to(".search-card", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.8
    });
});