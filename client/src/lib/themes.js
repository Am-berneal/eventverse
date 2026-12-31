// Gen Z themes. Colors live in index.css under [data-theme="..."];
// this list drives the picker UI (name, vibe line and preview swatches).
export const themes = [
  {
    id: "neon",
    tag: "Active vibe",
    tagStyle: "neon",
    name: "Neon Night",
    emoji: "🌃",
    vibe: "Electric violet & lime. The OG rave look.",
    swatch: ["#0b0b12", "#7c3aed", "#c6ff3d", "#ff3d8b"],
  },
  {
    id: "vaporwave",
    tag: "Retro",
    tagStyle: "hot",
    name: "Vaporwave",
    emoji: "🌴",
    vibe: "Sunset pinks & arcade cyan, straight outta '95.",
    swatch: ["#140a24", "#ff4fd8", "#3df5ff", "#ffb347"],
  },
  {
    id: "y2k",
    tag: "Cyber",
    tagStyle: "brand",
    name: "Y2K Chrome",
    emoji: "💿",
    vibe: "Bubblegum, baby blue & butterfly-clip energy.",
    swatch: ["#0a0f22", "#5b8cff", "#ff8ad8", "#fff27a"],
  },
  {
    id: "matcha",
    nameClass: "font-serif italic",
    tag: "Editorial",
    tagStyle: "muted",
    name: "Matcha Dusk",
    emoji: "🍵",
    vibe: "Soft greens & peach. Cottagecore but make it night.",
    swatch: ["#0d130e", "#7fb069", "#ffb38a", "#ff7a7a"],
  },
  {
    id: "thapar",
    tag: "Campus edition",
    tagStyle: "neon",
    name: "Thapar Maroon",
    emoji: "🏛️",
    vibe: "TIET maroon & heritage gold. Patiala pride, after dark.",
    swatch: ["#12070a", "#a3203a", "#f5c04a", "#ff6b4a"],
  },
  {
    id: "brutalist",
    nameClass: "font-mono uppercase tracking-tight",
    tag: "Raw // Archive",
    tagStyle: "raw",
    name: "Brutalist",
    emoji: "🧱",
    vibe: "Hard edges, raw mono type, zero chill.",
    swatch: ["#000000", "#ff3b00", "#ffe600", "#ffffff"],
  },
];

export const DEFAULT_THEME = "neon";
