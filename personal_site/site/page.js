// Draws any Page made in Studio. Vercel sends every address that isn't a file here
// (vercel.json), so msbivens.com/lists shows the Page whose address is "lists"; an address
// with no Page goes to /404.
import { BLOCKS, block, tabs } from "./blocks.js";
import { ICON, LINK, TEST_DATA, sanityQuery } from "./sanity.js";
import { iconImg, linkTarget } from "./icons.js";

const QUERY = `*[_type == "page" && slug.current == $slug][0]{
  title, windowStyle, windowTitle, folderPath, description,
  "icon": icon${ICON},
  "closeLink": closeLink${LINK},
  "content": content[]${BLOCKS}
}`;

// Each window style's program name, default icon and menu bar. Same styles and icons as
// studio/schemaTypes/website/page.tsx.
const WINDOW_STYLES = {
  notepad: { program: "Notepad", icon: "Notepad", menu: ["File", "Edit", "Search", "Help"] },
  wordpad: { program: "WordPad", icon: "Wordpad", menu: ["File", "Edit", "View", "Insert", "Format", "Help"] },
  program: { icon: "Globe" },
  explorer: { icon: "FolderOpen" },
  dialog: { icon: "InfoBubble" },
};

const el = (tag, className, ...children) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children.filter((child) => child !== null && child !== undefined));
  return node;
};

function titleBar({ title, icon, closeHref, gradient, closeOnly }) {
  const control = (label, text) => {
    const a = el("a", "", text);
    a.href = closeHref;
    a.setAttribute("aria-label", label);
    return a;
  };
  return el(
    "div",
    gradient ? "title-bar gradient" : "title-bar",
    el("div", "title-text", icon ? iconImg(icon, 16) : null, el("span", "", title)),
    closeOnly
      ? el("div", "title-controls", control("Close", "X"))
      : el("div", "title-controls", control("Minimize", "_"), el("span", "", "□"), control("Close", "X")),
  );
}

const blocks = (content) => (content ?? []).map(block).filter(Boolean);

// Program windows show Tabs as real tabs under the title bar; the blocks around them go in
// a plain pane.
function programPanes(content) {
  const out = [];
  let loose = [];
  const flush = () => {
    if (loose.length) out.push(el("div", "view-pane", ...blocks(loose)));
    loose = [];
  };
  for (const item of content ?? []) {
    if (item._type === "tabsBlock") {
      flush();
      out.push(tabs(item));
    } else loose.push(item);
  }
  flush();
  return out;
}

function renderWindow(page) {
  const style = WINDOW_STYLES[page.windowStyle] ?? WINDOW_STYLES.notepad;
  const icon = page.icon?.preset || page.icon?.upload ? page.icon : { preset: style.icon };
  const explorer = page.windowStyle === "explorer";
  const title =
    page.windowTitle ||
    (style.program ? `${page.title} - ${style.program}` : explorer && page.folderPath ? `Exploring - ${page.folderPath}` : page.title);
  const closeHref = linkTarget(page.closeLink)?.href ?? "/";

  document.title = title;
  if (page.description) document.querySelector('meta[name="description"]')?.setAttribute("content", page.description);

  // The taskbar button for this window.
  const app = document.getElementById("active-app");
  app.replaceChildren(iconImg(icon, 16), page.title);
  app.hidden = false;

  if (page.windowStyle === "dialog") {
    document.body.classList.add("dialog-page");
    return el(
      "div",
      "prop-window dialog-window",
      titleBar({ title, closeHref, closeOnly: true }),
      el("div", "prop-body dialog-body", iconImg(icon, 32, "dialog-icon"), el("div", "dialog-content", ...blocks(page.content))),
    );
  }
  if (explorer) {
    return el(
      "div",
      "explorer-window",
      titleBar({ title, icon, closeHref, gradient: true, closeOnly: true }),
      el("div", "address-bar", el("span", "", "Address"), el("div", "address-input", page.folderPath ?? "")),
      el("div", "view-pane explorer-pane", ...blocks(page.content)),
    );
  }
  if (page.windowStyle === "program") {
    return el("div", "program-window", titleBar({ title, icon, closeHref, gradient: true }), ...programPanes(page.content));
  }
  const wordpad = page.windowStyle === "wordpad";
  return el(
    "div",
    wordpad ? "program-window wordpad-window" : "notepad-window",
    titleBar({ title, icon, closeHref }),
    el("div", "menu-bar", ...style.menu.map((item) => el("span", "", item))),
    el("div", wordpad ? "text-content wordpad-content" : "text-content", ...blocks(page.content)),
  );
}

function renderError() {
  document.title = "Error";
  return el(
    "div",
    "prop-window dialog-window",
    titleBar({ title: "Error", closeHref: "/", closeOnly: true }),
    el(
      "div",
      "prop-body dialog-body",
      iconImg({ preset: "Forbidden" }, 32, "dialog-icon"),
      el("p", "dialog-content", "This page couldn't be loaded. Check your connection and refresh to try again."),
    ),
  );
}

const main = document.getElementById("page");
// Local servers don't do Vercel's rewrite, so /page?slug=lists works too.
const path = decodeURIComponent(location.pathname).replace(/^\/+|\/+$/g, "").replace(/\.html$/, "");
const slug = path === "page" ? (new URLSearchParams(location.search).get("slug") ?? "") : path;
sanityQuery(QUERY, { slug })
  .then((page) => {
    if (!page) return location.replace(TEST_DATA ? "/404?data=test" : "/404");
    main.replaceChildren(renderWindow(page));
  })
  .catch((err) => {
    console.warn("Page could not be loaded:", err);
    document.body.classList.add("dialog-page");
    main.replaceChildren(renderError());
  })
  .finally(() => main.removeAttribute("aria-busy"));
