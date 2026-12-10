// The home page's desktop icons, from the Desktop record in Studio (an ordered list of
// Shortcuts).
import { SHORTCUT, sanityQuery } from "./sanity.js";
import { iconImg, shortcutAnchor, showsArrow } from "./icons.js";

const QUERY = `*[_id == "desktop"][0]{ "icons": icons[]->${SHORTCUT} }`;

function desktopIcon(shortcut) {
  const a = shortcutAnchor(shortcut, "icon");
  if (!a) return null;
  const frame = document.createElement("span");
  frame.className = "icon-frame";
  const img = iconImg(shortcut.icon, 32, "icon-img");
  if (img) frame.append(img);
  if (showsArrow(shortcut)) {
    // Win95's shortcut arrow is a full-size overlay with the arrow in its corner.
    const arrow = iconImg({ preset: "Shortcut" }, 32, "icon-arrow");
    frame.append(arrow);
  }
  a.append(frame, shortcut.label);
  return a;
}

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
    desktopEl.replaceChildren(...(desktop?.icons ?? []).filter(Boolean).map(desktopIcon).filter(Boolean));
  })
  .catch((err) => {
    console.warn("Desktop could not be loaded:", err);
    showError(desktopEl);
  })
  .finally(() => desktopEl.removeAttribute("aria-busy"));
