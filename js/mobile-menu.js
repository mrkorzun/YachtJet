const menu = document.querySelector(".mobile-menu");
const openButton = document.querySelector("[data-menu-open]");
const closeButton = document.querySelector("[data-menu-close]");
// everything behind the panel is disabled while it is open
const background = document.querySelectorAll(".header-bar, main, footer");

function setMenu(isOpen) {
  menu.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  openButton.setAttribute("aria-expanded", String(isOpen));
  background.forEach((element) => (element.inert = isOpen));
}

function closeMenu() {
  setMenu(false);
  openButton.focus({ preventScroll: true });
}

openButton.addEventListener("click", () => {
  setMenu(true);
  closeButton.focus({ preventScroll: true });
});

closeButton.addEventListener("click", closeMenu);

menu.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("is-open")) {
    closeMenu();
  }
});

window.matchMedia("(min-width: 768px)").addEventListener("change", (event) => {
  if (event.matches) setMenu(false);
});
