// Native disclosure works without scripts. Escape returns focus to the toggle.
document.addEventListener("keydown", function (event) {
  if (event.key !== "Escape") return;
  const menu = document.querySelector(".mobile-menu[open]");
  if (!menu) return;
  menu.open = false;
  menu.querySelector("summary").focus();
});
