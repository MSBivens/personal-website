// The parts every page shares: the Start menu, the favicon and the built-in pages' wording,
// from the Start Menu and Site Settings records in Studio. Pages need
// `<script type="module" src="/site/chrome.js">`, plus an empty #start-menu for the menu
// (script.js opens and closes it).
import { ICON, SHORTCUT, sanityQuery } from "./sanity.js";
import { iconImg, iconSrc, shortcutAnchor } from "./icons.js";

// Site Settings text fields that hand-written pages can show: an element with
// data-setting="notFoundHeading" gets that field's text, and keeps its own when it's empty.
const TEXT_SETTINGS = ["homeTitle", "notFoundHeading", "notFoundMessage", "bsodMessage", "shutdownMessage", "restartText"];

const QUERY = `{
  "menu": *[_id == "startMenu"][0]{
    sidebarText,
    "items": items[]{
      _type, label, emoji, "icon": icon${ICON},
      "shortcut": shortcut->${SHORTCUT}
    }
  },
  "settings": *[_id == "siteSettings"][0]{ "favicon": favicon${ICON}, ${TEXT_SETTINGS.join(", ")} }
}`;

// Used when Sanity can't be reached, so the menu still gets you home.
const FALLBACK_MENU = {
  items: [
    { _type: "startMenuShortcut", shortcut: { label: "Home Desktop", link: { kind: "path", path: "/" } }, emoji: "🏠" },
    { _type: "startMenuSeparator" },
    {
      _type: "startMenuShortcut",
      shortcut: { label: "Shut Down...", link: { kind: "path", path: "/shutdown" } },
      emoji: "🚪",
    },
  ],
};

const DEFAULT_FAVICON = { preset: "Logo" };

function menuItem(item) {
  if (item._type === "startMenuSeparator") {
    const hr = document.createElement("hr");
    hr.className = "start-separator";
    return hr;
  }
  // A shortcut that was deleted or unpublished leaves nothing to link to.
  const a = shortcutAnchor(item.shortcut, "start-item");
  if (!a) return null;
  // The item's own emoji or icon, else the shortcut's icon.
  if (item.emoji) {
    a.append(`${item.emoji} `);
  } else {
    const img = iconImg(item.icon?.preset || item.icon?.upload ? item.icon : item.shortcut.icon, 16, "start-item-icon");
    if (img) a.append(img);
  }
  a.append(item.label || item.shortcut.label);
  return a;
}

function renderMenu(menuEl, menu) {
  const sidebar = document.createElement("div");
  sidebar.className = "start-menu-sidebar";
  sidebar.textContent = menu.sidebarText || "Windows 95";
  menuEl.replaceChildren(sidebar, ...(menu.items ?? []).map(menuItem).filter(Boolean));
}

function setFavicon(icon) {
  const href = iconSrc(icon, 32);
  if (!href) return;
  let link = document.querySelector('link[rel="icon"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.append(link);
  }
  link.type = icon?.upload?.extension === "svg" ? "image/svg+xml" : "image/png";
  link.href = href;
}

function fillSettings(settings) {
  for (const el of document.querySelectorAll("[data-setting]")) {
    const text = settings?.[el.dataset.setting];
    if (text) el.textContent = text;
  }
}

const menuEl = document.getElementById("start-menu");
setFavicon(DEFAULT_FAVICON);
sanityQuery(QUERY)
  .then(({ menu, settings }) => {
    if (menuEl) renderMenu(menuEl, menu ?? FALLBACK_MENU);
    if (settings?.favicon) setFavicon(settings.favicon);
    fillSettings(settings);
  })
  .catch((err) => {
    console.warn("Start menu could not be loaded:", err);
    if (menuEl) renderMenu(menuEl, FALLBACK_MENU);
  });
