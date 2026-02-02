AOS.init({
  duration: 1000,
  once: true
});

/* Hamburger menu toggle */
const menuBtn = document.getElementById("menuBtn");
const dropdownMenu = document.getElementById("dropdownMenu");

menuBtn.addEventListener("click", () => {
  dropdownMenu.style.display =
    dropdownMenu.style.display === "block" ? "none" : "block";
});

document.querySelectorAll(".dropdown-menu-custom a").forEach(link => {
  link.addEventListener("click", () => {
    dropdownMenu.style.display = "none";
  });
});

/* Project toggle */
function toggleProject(id) {
  const el = document.getElementById(id);
  el.style.display = el.style.display === "block" ? "none" : "block";
}

/* Particles */
particlesJS("particles-js", {
  particles: {
    number: { value: 70 },
    color: { value: "#00f5d4" },
    size: { value: 2 },
    line_linked: {
      enable: true,
      distance: 120,
      color: "#00f5d4",
      opacity: 0.2
    },
    move: { enable: true, speed: 1 }
  }
});
