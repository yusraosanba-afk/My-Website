// Show and hide the navigation menu on small screens.
const menuButton = document.getElementById("menuButton");
const mainNav = document.getElementById("mainNav");

menuButton.addEventListener("click", function () {
  mainNav.classList.toggle("show");
});

// Close menu after clicking a link.
const navLinks = mainNav.querySelectorAll("a");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    mainNav.classList.remove("show");
  });
});

// Update the year.
document.getElementById("year").textContent = new Date().getFullYear();