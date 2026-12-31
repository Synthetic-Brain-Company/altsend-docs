// Fumadocs ships its own copy of some Lucide icons (buttons, arrows, note marks).
// While the site is built, this swaps each of those files for the matching Phosphor icon,
// so the docs use one icon library (docs/DECISIONS.md D-019). Set up in next.config.mjs.
const path = require("node:path");

// Lucide file name: [Phosphor icon, weight]
const icons = {
  airplay: ["Airplay"],
  "arrow-left": ["ArrowLeft"],
  "arrow-right": ["ArrowRight"],
  "arrow-up-right": ["ArrowUpRight"],
  check: ["Check"],
  "chevron-down": ["CaretDown"],
  "chevron-left": ["CaretLeft"],
  "chevron-right": ["CaretRight"],
  "chevrons-up-down": ["CaretUpDown"],
  "circle-check": ["CheckCircle", "fill"],
  "circle-exclamation-point": ["WarningCircle", "fill"],
  "circle-x": ["XCircle", "fill"],
  clipboard: ["Clipboard"],
  copy: ["Copy"],
  "copy-check": ["Check"],
  ellipsis: ["DotsThree"],
  "external-link": ["ArrowSquareOut"],
  file: ["File"],
  folder: ["Folder"],
  "folder-open": ["FolderOpen"],
  "git-fork": ["GitFork"],
  hash: ["Hash"],
  house: ["House"],
  info: ["Info", "fill"],
  languages: ["Translate"],
  lightbulb: ["Lightbulb", "fill"],
  link: ["Link"],
  "message-circle": ["ChatCircle"],
  monitor: ["Monitor"],
  moon: ["Moon"],
  "panel-left": ["SidebarSimple"],
  search: ["MagnifyingGlass"],
  "square-pen": ["NotePencil"],
  star: ["Star"],
  sun: ["Sun"],
  "sun-moon": ["CircleHalf"],
  "text-align-start": ["TextAlignLeft"],
  "triangle-exclamation-point": ["Warning", "fill"],
  x: ["X"],
  "zoom-in": ["MagnifyingGlassPlus"],
  "zoom-out": ["MagnifyingGlassMinus"],
};

module.exports = function phosphorLoader() {
  const name = path.basename(this.resourcePath, ".js");
  // A new icon after a Fumadocs upgrade stops the build, so Lucide cannot slip back in.
  if (!icons[name]) throw new Error(`No Phosphor icon for "${name}". Add it to ${__filename}.`);
  const [glyph, weight = "regular"] = icons[name];
  const file = path.join(__dirname, "..", "node_modules/@phosphor-icons/react/dist/ssr", glyph);
  const from = path
    .relative(path.dirname(this.resourcePath), `${file}.es.js`)
    .replaceAll("\\", "/");

  // 24 and aria-hidden are what Lucide did by default. The stroke settings do not apply here.
  return `import { createElement } from "react";
import { ${glyph}Icon as Glyph } from "${from}";
export default function Icon({ size = 24, strokeWidth, absoluteStrokeWidth, ...props }) {
  return createElement(Glyph, { size, weight: "${weight}", "aria-hidden": true, ...props });
}
`;
};
