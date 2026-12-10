// Usage: npm run icons
// Copies the Windows 95 icons below from @react95/icons (MIT, pinned in package.json) into
// personal_site/icons/win95/ as <name>-32.png and <name>-16.png, and writes the list Studio's
// icon picker shows (studio/schemaTypes/website/win95Icons.ts). To offer another icon, add it
// here and run the script again. Names are the package's file names, e.g. "FileText" for
// png/FileText_32x32_4.png; browse them at https://cdn.jsdelivr.net/npm/@react95/icons@2.16.0/png/
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const ROOT = path.join(__dirname, "..");
// Read from the folder directly: the package's exports map hides its files from require().
const PKG = path.join(ROOT, "node_modules", "@react95", "icons");
const VERSION = JSON.parse(fs.readFileSync(path.join(PKG, "package.json"), "utf8")).version;
const SRC = path.join(PKG, "png");
const OUT = path.join(ROOT, "personal_site", "icons", "win95");
const LIST = path.join(ROOT, "studio", "schemaTypes", "website", "win95Icons.ts");

// [name, label, group]. Order is the order in the picker.
const ICONS = [
  ["Logo", "Windows logo", "System"],
  ["Computer", "My Computer", "System"],
  ["Desktop", "Desktop", "System"],
  ["Network", "Network", "System"],
  ["Settings", "Control Panel", "System"],
  ["Printer", "Printer", "System"],
  ["RecycleEmpty", "Recycle Bin (empty)", "System"],
  ["RecycleFull", "Recycle Bin (full)", "System"],
  ["PowerOff", "Shut down", "System"],
  ["Timedate", "Clock", "System"],
  ["Shortcut", "Shortcut arrow", "System"],

  ["Forbidden", "Error", "Messages"],
  ["Warning", "Warning", "Messages"],
  ["InfoBubble", "Information", "Messages"],
  ["QuestionBubble", "Question", "Messages"],
  ["Issue", "Question mark", "Messages"],
  ["HelpBook", "Help book", "Messages"],
  ["Bulb", "Idea", "Messages"],
  ["Star", "Star", "Messages"],

  ["Folder", "Folder", "Files & folders"],
  ["FolderOpen", "Folder (open)", "Files & folders"],
  ["FolderFile", "Folder with files", "Files & folders"],
  ["FolderExe", "Programs folder", "Files & folders"],
  ["FolderShared", "Shared folder", "Files & folders"],
  ["WindowsExplorer", "Explorer", "Files & folders"],
  ["FileText", "Text file", "Files & folders"],
  ["FilePen", "Text file (pen)", "Files & folders"],
  ["Files", "Documents", "Files & folders"],
  ["Notepad", "Notepad", "Files & folders"],
  ["Write1", "Writing", "Files & folders"],
  ["Wordpad", "WordPad", "Files & folders"],
  ["Bookmark", "Book", "Files & folders"],
  ["FileFind", "Find file", "Files & folders"],
  ["FileCorrupted", "Damaged file", "Files & folders"],
  ["Lock", "Lock", "Files & folders"],
  ["Key", "Key", "Files & folders"],
  ["Keys", "Keys", "Files & folders"],

  ["Globe", "Globe", "Internet"],
  ["Earth", "Earth", "Internet"],
  ["Explore", "Explore the web", "Internet"],
  ["Ie", "Internet Explorer", "Internet"],
  ["MicrosoftNetwork", "MSN", "Internet"],
  ["Mail", "Mail", "Internet"],
  ["Mailnews2", "Letters", "Internet"],
  ["Textchat", "Chat", "Internet"],
  ["Phone2", "Phone", "Internet"],
  ["User", "Person", "Internet"],

  ["BatExec", "Program", "Programs"],
  ["BatExec2", "Program (gears)", "Programs"],
  ["Wscript1", "Script", "Programs"],
  ["MsDos", "MS-DOS", "Programs"],
  ["Install", "Install", "Programs"],
  ["Plugin", "Plugin", "Programs"],
  ["Regedit", "Registry", "Programs"],
  ["Calculator", "Calculator", "Programs"],
  ["Mspaint", "Paint", "Programs"],
  ["Brush", "Art", "Programs"],
  ["Tree", "Tree", "Programs"],

  ["Camera", "Camera", "Media"],
  ["MediaAudio", "Sound", "Media"],
  ["MediaCd", "Music CD", "Media"],
  ["CdMusic", "CD player", "Media"],
  ["MediaVideo", "Video", "Media"],
  ["Mic", "Microphone", "Media"],

  ["Winmine1", "Minesweeper", "Games"],
  ["Sol1", "Solitaire", "Games"],
  ["Freecell1", "FreeCell", "Games"],
  ["Mshearts1", "Hearts", "Games"],
  ["PinballIcon1", "Pinball", "Games"],
];

// The package's 16px Logo is a different picture (a computer), so the 16px flag the Start
// button needs is scaled down from the 32px one instead.
const SCALE_16 = ["Logo"];

// Only on the One For All map's toolbar, so not offered in the picker.
const SITE_ONLY = ["Binoc", "Tick"];

// Best file for a size: that size at 16 colours, then 256, then true colour.
function pick(files, name, size) {
  for (const depth of [4, 8, 32]) {
    const file = `${name}_${size}x${size}_${depth}.png`;
    if (files.has(file)) return file;
  }
  return null;
}

// Largest file of the icon, to scale from when a size is missing.
function largest(files, name) {
  const re = new RegExp(`^${name}_(\\d+)x\\1_(\\d+)\\.png$`);
  return [...files]
    .map((file) => file.match(re))
    .filter(Boolean)
    .sort((a, b) => b[1] - a[1] || b[2] - a[2])[0]?.[0];
}

async function write(files, name, size) {
  const out = path.join(OUT, `${name}-${size}.png`);
  const rescale = size === 16 && SCALE_16.includes(name);
  const exact = rescale ? null : pick(files, name, size);
  if (exact) return fs.copyFileSync(path.join(SRC, exact), out);
  const from = rescale ? pick(files, name, 32) : largest(files, name);
  if (!from) throw new Error(`No icon called "${name}" in @react95/icons ${VERSION}`);
  // Shrinking smooths; enlarging a 16px-only icon keeps its pixels square.
  const kernel = parseInt(from.split("_")[1], 10) > size ? "lanczos3" : "nearest";
  await sharp(path.join(SRC, from)).resize(size, size, { kernel }).png().toFile(out);
  console.log(`  ${name}-${size}.png scaled from ${from}`);
}

(async () => {
  const files = new Set(fs.readdirSync(SRC));
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });

  const names = [...ICONS.map(([name]) => name), ...SITE_ONLY];
  for (const name of names) {
    await write(files, name, 32);
    await write(files, name, 16);
  }

  const entries = ICONS.map(
    ([name, label, group]) =>
      `  {name: '${name}', label: '${label}', group: '${group}', file: '${pick(files, name, 32) ?? largest(files, name)}'},`,
  );
  fs.writeFileSync(
    LIST,
    `// Generated by \`npm run icons\` (tools/win95-icons.js). Edit the list there, not here.\n` +
      `// The icons Studio's picker offers. The site serves them from /icons/win95/<name>-32.png\n` +
      `// and -16.png; Studio shows them from the same package on jsDelivr.\n\n` +
      `export const WIN95_ICONS_CDN = 'https://cdn.jsdelivr.net/npm/@react95/icons@${VERSION}/png/'\n\n` +
      `export type Win95Icon = {name: string; label: string; group: string; file: string}\n\n` +
      `export const WIN95_ICONS: Win95Icon[] = [\n${entries.join("\n")}\n]\n`,
  );
  console.log(`${names.length} icons → ${path.relative(ROOT, OUT)}; picker list → ${path.relative(ROOT, LIST)}`);
})();
