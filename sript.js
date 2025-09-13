// script.js
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll("nav a");

  navLinks.forEach(link => {
    if (link.href === window.location.href) {
      link.style.color = "#f4b400";
    }
  });
});
