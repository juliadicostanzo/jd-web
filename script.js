const menuButton = document.querySelector("#menu-button");
const menu = document.querySelector("#site-menu");
const burger = menuButton.querySelector(".burger");

function setMenu(open) {
  menu.classList.toggle("open", open);
  burger.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
}

menuButton.addEventListener("click", () => {
  setMenu(!menu.classList.contains("open"));
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
  }
});

const dialog = document.querySelector("#project-dialog");
const modal = dialog.querySelector(".modal");
let opener = null;

document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", () => {
    const template = document.querySelector("#" + button.dataset.open);
    modal.innerHTML = template.innerHTML;
    opener = button;
    dialog.showModal();
  });
});

dialog.addEventListener("click", (event) => {
  if (event.target.closest("[data-close]")) {
    dialog.close();
    return;
  }

  const rect = dialog.getBoundingClientRect();
  const inside =
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom;

  if (!inside) dialog.close();
});

dialog.addEventListener("close", () => {
  if (opener) opener.focus();
});

// The Resume button stays visible and does nothing until a PDF is added.
// To turn it on, replace the button in index.html with:
// <a class="btn btn-ghost" href="public/resume.pdf" download> ... Resume</a>
document.querySelector("#resume-button").addEventListener("click", (event) => {
  event.preventDefault();
});
