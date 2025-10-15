AOS.init({ duration: 1000, once: true });

const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// Dark Mode Toggle
const toggle = document.getElementById("themeToggle");
const icon = document.getElementById("themeIcon");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  icon.classList.replace("bi-moon", "bi-sun");
}

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    icon.classList.replace("bi-moon", "bi-sun");
    localStorage.setItem("theme", "dark");
  } else {
    icon.classList.replace("bi-sun", "bi-moon");
    localStorage.setItem("theme", "light");
  }
});
