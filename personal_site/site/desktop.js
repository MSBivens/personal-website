// The home page's desktop icons, from the Desktop record in Studio (an ordered list of
// Shortcuts).
import { SHORTCUT, sanityQuery } from "./sanity.js";
import { iconImg, shortcutIcon } from "./icons.js";

const QUERY = `*[_id == "desktop"][0]{ "icons": icons[]->${SHORTCUT} }`;

function showError(desktopEl) {
  const box = document.createElement("p");
  box.className = "desktop-error";
  box.append(iconImg({ preset: "Forbidden" }, 32), "The desktop icons couldn't be loaded. Refresh the page to try again.");
  desktopEl.replaceChildren(box);
}

const desktopEl = document.getElementById("desktop");
sanityQuery(QUERY)
  .then((desktop) => {
    // A shortcut that was deleted or unpublished comes back as null.
    desktopEl.replaceChildren(...(desktop?.icons ?? []).filter(Boolean).map(shortcutIcon).filter(Boolean));
  })
  .catch((err) => {
    console.warn("Desktop could not be loaded:", err);
    showError(desktopEl);
  })
  .finally(() => desktopEl.removeAttribute("aria-busy"));
