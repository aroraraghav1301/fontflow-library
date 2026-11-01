export type FontCategory = "Sans" | "Serif" | "Display" | "Mono" | "Handwriting";

export interface FontItem {
  name: string;
  category: FontCategory;
  weights: number[];
}

export const FONTS: FontItem[] = [
  { name: "Inter", category: "Sans", weights: [400, 600, 800] },
  { name: "Manrope", category: "Sans", weights: [400, 600, 800] },
  { name: "DM Sans", category: "Sans", weights: [400, 500, 700] },
  { name: "Space Grotesk", category: "Sans", weights: [400, 500, 700] },
  { name: "Outfit", category: "Sans", weights: [300, 500, 800] },
  { name: "Figtree", category: "Sans", weights: [400, 600, 800] },
  { name: "Sora", category: "Sans", weights: [400, 600, 800] },
  { name: "Plus Jakarta Sans", category: "Sans", weights: [400, 600, 800] },
  { name: "Work Sans", category: "Sans", weights: [400, 500, 700] },
  { name: "Rubik", category: "Sans", weights: [400, 500, 700] },
  { name: "Montserrat", category: "Sans", weights: [400, 600, 800] },
  { name: "Poppins", category: "Sans", weights: [400, 600, 800] },
  { name: "Playfair Display", category: "Serif", weights: [400, 700, 900] },
  { name: "Fraunces", category: "Serif", weights: [400, 600, 900] },
  { name: "Lora", category: "Serif", weights: [400, 600, 700] },
  { name: "Merriweather", category: "Serif", weights: [400, 700, 900] },
  { name: "Cormorant Garamond", category: "Serif", weights: [400, 600, 700] },
  { name: "Libre Baskerville", category: "Serif", weights: [400, 700] },
  { name: "Instrument Serif", category: "Serif", weights: [400] },
  { name: "DM Serif Display", category: "Serif", weights: [400] },
  { name: "EB Garamond", category: "Serif", weights: [400, 600, 800] },
  { name: "Bebas Neue", category: "Display", weights: [400] },
  { name: "Abril Fatface", category: "Display", weights: [400] },
  { name: "Archivo Black", category: "Display", weights: [400] },
  { name: "Syne", category: "Display", weights: [400, 600, 800] },
  { name: "Unbounded", category: "Display", weights: [400, 600, 900] },
  { name: "Righteous", category: "Display", weights: [400] },
  { name: "Bungee", category: "Display", weights: [400] },
  { name: "JetBrains Mono", category: "Mono", weights: [400, 600, 800] },
  { name: "Fira Code", category: "Mono", weights: [400, 500, 700] },
  { name: "IBM Plex Mono", category: "Mono", weights: [400, 500, 700] },
  { name: "Space Mono", category: "Mono", weights: [400, 700] },
  { name: "Source Code Pro", category: "Mono", weights: [400, 600, 800] },
  { name: "Dancing Script", category: "Handwriting", weights: [400, 700] },
  { name: "Caveat", category: "Handwriting", weights: [400, 700] },
  { name: "Pacifico", category: "Handwriting", weights: [400] },
  { name: "Great Vibes", category: "Handwriting", weights: [400] },
  { name: "Kalam", category: "Handwriting", weights: [400, 700] },
];

const FALLBACK: Record<FontCategory, string> = {
  Sans: "sans-serif",
  Serif: "serif",
  Display: "sans-serif",
  Mono: "monospace",
  Handwriting: "cursive",
};

export function fontUrl(f: FontItem): string {
  const fam = f.name.replace(/ /g, "+");
  const w = f.weights.length > 1 || f.weights[0] !== 400 ? `:wght@${f.weights.join(";")}` : "";
  return `https://fonts.googleapis.com/css2?family=${fam}${w}&display=swap`;
}

export function allFontsUrl(): string {
  return (
    "https://fonts.googleapis.com/css2?" +
    FONTS.map((f) => {
      const fam = f.name.replace(/ /g, "+");
      const w = f.weights.length > 1 || f.weights[0] !== 400 ? `:wght@${f.weights.join(";")}` : "";
      return `family=${fam}${w}`;
    }).join("&") +
    "&display=swap"
  );
}

export const cssStack = (f: FontItem) => `'${f.name}', ${FALLBACK[f.category]}`;

export function snippets(f: FontItem) {
  const url = fontUrl(f);
  return {
    javascript: `// Paste once, e.g. in main.js
const link = document.createElement("link");
link.rel = "stylesheet";
link.href = "${url}";
document.head.appendChild(link);`,
    typescript: `// Paste once, e.g. in main.ts
const link: HTMLLinkElement = document.createElement("link");
link.rel = "stylesheet";
link.href = "${url}";
document.head.appendChild(link);`,
    python: `# Flask / Django / FastAPI — inject into your HTML <head>
FONT_URL = "${url}"

def font_link() -> str:
    return f'<link rel="stylesheet" href="{FONT_URL}">'

# e.g. in a Jinja template: {{ font_link()|safe }}`,
    css: `/* Then use it by name anywhere in your CSS */
body {
  font-family: ${cssStack(f)};
}`,
  };
}
