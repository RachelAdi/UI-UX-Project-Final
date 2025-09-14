const burger = document.querySelector(".burger");
const navLinks = document.getElementById("nav-links");
const navItems = navLinks.querySelectorAll("li");

burger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
  burger.classList.toggle("toggle");

  navItems.forEach((link, index) => {
    if (link.style.animation) {
      link.style.animation = "";
    } else {
      link.style.animation = `navLinkFade 0.5s ease forwards ${
        index / 7 + 0.3
      }s`;
    }
  });
});
