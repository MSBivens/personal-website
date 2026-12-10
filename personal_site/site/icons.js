// Icon and link helpers shared by the site's pages.

/** The image URL for an icon picked in Studio: an upload wins over a Win95 preset. */
export function iconSrc(icon, size = 32) {
  const upload = icon?.upload;
  if (upload?.url) {
    // Sanity resizes uploads on the fly; SVGs can't be resized, but don't need to be.
    return upload.extension === "svg" ? upload.url : `${upload.url}?w=${size * 2}&h=${size * 2}&fit=max`;
  }
  if (icon?.preset) return `/icons/win95/${icon.preset}-${size}.png`;
  return null;
}

/** An <img> for an icon, or null when none is set. */
export function iconImg(icon, size = 32, className = "") {
  const src = iconSrc(icon, size);
  if (!src) return null;
  const img = document.createElement("img");
  img.src = src;
  img.alt = "";
  img.width = size;
  img.height = size;
  if (className) img.className = className;
  return img;
}

/** Where a link goes, and whether it's another website. */
export function linkTarget(link) {
  if (link?.kind === "url" && link.url) return { href: link.url, external: true };
  if (link?.kind === "path" && link.path) return { href: link.path, external: false };
  // A page that was deleted or unpublished has no slug, so the link is left out.
  if (link?.kind === "page" && link.pageSlug) return { href: `/${link.pageSlug}`, external: false };
  return null;
}

/**
 * An <a> for a Shortcut record, or null when its link is missing. Other websites open in a
 * new tab unless the shortcut says otherwise.
 */
export function shortcutAnchor(shortcut, className) {
  const target = linkTarget(shortcut?.link);
  if (!target) return null;
  const a = document.createElement("a");
  a.className = className;
  a.href = target.href;
  if (shortcut.newTab === "yes" || (shortcut.newTab !== "no" && target.external)) {
    a.target = "_blank";
    a.rel = "noopener";
  }
  return a;
}

/** Whether a shortcut's icon gets the shortcut arrow: by default, only links to other websites. */
export function showsArrow(shortcut) {
  if (shortcut.arrow === "show") return true;
  if (shortcut.arrow === "hide") return false;
  return linkTarget(shortcut.link)?.external ?? false;
}

/** A Shortcut as a desktop-style icon (the desktop and Icon grid blocks), or null without a link. */
export function shortcutIcon(shortcut) {
  const a = shortcutAnchor(shortcut, "icon");
  if (!a) return null;
  const frame = document.createElement("span");
  frame.className = "icon-frame";
  const img = iconImg(shortcut.icon, 32, "icon-img");
  if (img) frame.append(img);
  // Win95's shortcut arrow is a full-size overlay with the arrow in its corner.
  if (showsArrow(shortcut)) frame.append(iconImg({ preset: "Shortcut" }, 32, "icon-arrow"));
  a.append(frame, shortcut.label);
  return a;
}
