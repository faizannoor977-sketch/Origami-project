// FORM SUBMIT
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Thank you! Your message has been sent 😊");
  this.reset();
});



  const themeToggle = document.getElementById("themeToggle");
  const body = document.getElementById("body");

  // Load saved theme
  if(localStorage.getItem("theme") === "dark"){
    body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
  }

  // Toggle dark mode
  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    if(body.classList.contains("dark-mode")){
      themeToggle.textContent = "☀️";
      localStorage.setItem("theme", "dark");
    } else {
      themeToggle.textContent = "🌙";
      localStorage.setItem("theme", "light");
    }
  });




