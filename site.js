const views = Array.from(document.querySelectorAll(".view"));
const navLinks = document.querySelectorAll(".site-nav a");

function getDestination() {
  const target = document.getElementById(location.hash.slice(1));
  const view = target?.closest(".view") ?? views[0];
  return { view, target };
}

function showDestination({ navigate = false } = {}) {
  const { view, target } = getDestination();

  for (const panel of views) {
    panel.hidden = panel !== view;
  }

  for (const link of navLinks) {
    if (link.hash === "#" + view.id) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }

  const title = view.querySelector("h1");
  document.title = view === views[0]
    ? "Formalizing consciousness · Lossfunk"
    : title.textContent + " · Formalizing consciousness";

  if (target && target !== view) {
    target.scrollIntoView();
    if (navigate) target.querySelector("[tabindex]")?.focus({ preventScroll: true });
  } else if (navigate) {
    window.scrollTo(0, 0);
    title.focus({ preventScroll: true });
  }
}

document.querySelector(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  document.getElementById("main").focus();
});

window.addEventListener("hashchange", () => showDestination({ navigate: true }));
showDestination();
