export type FontCategory = "Sans" | "Serif" | "Display" | "Mono" | "Handwriting" | "Scary" | "Happy";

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
  { name: "Nunito", category: "Sans", weights: [400, 600, 800] },
  { name: "Lato", category: "Sans", weights: [400, 700, 900] },
  { name: "Open Sans", category: "Sans", weights: [400, 600, 800] },
  { name: "Roboto", category: "Sans", weights: [400, 500, 700] },
  { name: "Raleway", category: "Sans", weights: [400, 600, 800] },
  { name: "Oswald", category: "Sans", weights: [400, 500, 700] },
  { name: "Barlow", category: "Sans", weights: [400, 600, 800] },
  { name: "Karla", category: "Sans", weights: [400, 600, 800] },
  { name: "Josefin Sans", category: "Sans", weights: [400, 600, 700] },
  { name: "Urbanist", category: "Sans", weights: [400, 600, 800] },
  { name: "Lexend", category: "Sans", weights: [400, 600, 800] },
  { name: "Mulish", category: "Sans", weights: [400, 600, 800] },
  { name: "Nunito Sans", category: "Sans", weights: [400, 700, 900] },
  { name: "Public Sans", category: "Sans", weights: [400, 600, 800] },
  { name: "Archivo", category: "Sans", weights: [400, 600, 800] },
  { name: "Heebo", category: "Sans", weights: [400, 600, 800] },
  { name: "Quicksand", category: "Sans", weights: [400, 600, 700] },
  { name: "Cabin", category: "Sans", weights: [400, 600, 700] },
  { name: "Playfair Display", category: "Serif", weights: [400, 700, 900] },
  { name: "Fraunces", category: "Serif", weights: [400, 600, 900] },
  { name: "Lora", category: "Serif", weights: [400, 600, 700] },
  { name: "Merriweather", category: "Serif", weights: [400, 700, 900] },
  { name: "Cormorant Garamond", category: "Serif", weights: [400, 600, 700] },
  { name: "Libre Baskerville", category: "Serif", weights: [400, 700] },
  { name: "Instrument Serif", category: "Serif", weights: [400] },
  { name: "DM Serif Display", category: "Serif", weights: [400] },
  { name: "EB Garamond", category: "Serif", weights: [400, 600, 800] },
  { name: "PT Serif", category: "Serif", weights: [400, 700] },
  { name: "Noto Serif", category: "Serif", weights: [400, 600, 700] },
  { name: "Bitter", category: "Serif", weights: [400, 600, 800] },
  { name: "Crimson Pro", category: "Serif", weights: [400, 600, 700] },
  { name: "Source Serif 4", category: "Serif", weights: [400, 600, 800] },
  { name: "Spectral", category: "Serif", weights: [400, 600, 800] },
  { name: "Zilla Slab", category: "Serif", weights: [400, 600, 700] },
  { name: "Arvo", category: "Serif", weights: [400, 700] },
  { name: "Vollkorn", category: "Serif", weights: [400, 600, 800] },
  { name: "Marcellus", category: "Serif", weights: [400] },
  { name: "Cormorant", category: "Serif", weights: [400, 600, 700] },
  { name: "Libre Caslon Text", category: "Serif", weights: [400, 700] },
  { name: "Bebas Neue", category: "Display", weights: [400] },
  { name: "Abril Fatface", category: "Display", weights: [400] },
  { name: "Archivo Black", category: "Display", weights: [400] },
  { name: "Syne", category: "Display", weights: [400, 600, 800] },
  { name: "Unbounded", category: "Display", weights: [400, 600, 900] },
  { name: "Righteous", category: "Display", weights: [400] },
  { name: "Bungee", category: "Display", weights: [400] },
  { name: "Alfa Slab One", category: "Display", weights: [400] },
  { name: "Shrikhand", category: "Display", weights: [400] },
  { name: "Monoton", category: "Display", weights: [400] },
  { name: "Lobster", category: "Display", weights: [400] },
  { name: "Fredoka", category: "Display", weights: [400, 600, 700] },
  { name: "Titan One", category: "Display", weights: [400] },
  { name: "Passion One", category: "Display", weights: [400, 700, 900] },
  { name: "Audiowide", category: "Display", weights: [400] },
  { name: "Orbitron", category: "Display", weights: [400, 600, 900] },
  { name: "Chakra Petch", category: "Display", weights: [400, 600, 700] },
  { name: "Silkscreen", category: "Display", weights: [400, 700] },
  { name: "Press Start 2P", category: "Display", weights: [400] },
  { name: "Rampart One", category: "Display", weights: [400] },
  { name: "Bowlby One SC", category: "Display", weights: [400] },
  { name: "Poiret One", category: "Display", weights: [400] },
  { name: "Ultra", category: "Display", weights: [400] },
  { name: "JetBrains Mono", category: "Mono", weights: [400, 600, 800] },
  { name: "Fira Code", category: "Mono", weights: [400, 500, 700] },
  { name: "IBM Plex Mono", category: "Mono", weights: [400, 500, 700] },
  { name: "Space Mono", category: "Mono", weights: [400, 700] },
  { name: "Source Code Pro", category: "Mono", weights: [400, 600, 800] },
  { name: "Ubuntu Mono", category: "Mono", weights: [400, 700] },
  { name: "Roboto Mono", category: "Mono", weights: [400, 500, 700] },
  { name: "Inconsolata", category: "Mono", weights: [400, 600, 800] },
  { name: "Anonymous Pro", category: "Mono", weights: [400, 700] },
  { name: "Courier Prime", category: "Mono", weights: [400, 700] },
  { name: "DM Mono", category: "Mono", weights: [400, 500] },
  { name: "Overpass Mono", category: "Mono", weights: [400, 600, 700] },
  { name: "VT323", category: "Mono", weights: [400] },
  { name: "Dancing Script", category: "Handwriting", weights: [400, 700] },
  { name: "Caveat", category: "Handwriting", weights: [400, 700] },
  { name: "Pacifico", category: "Handwriting", weights: [400] },
  { name: "Great Vibes", category: "Handwriting", weights: [400] },
  { name: "Kalam", category: "Handwriting", weights: [400, 700] },
  { name: "Shadows Into Light", category: "Handwriting", weights: [400] },
  { name: "Indie Flower", category: "Handwriting", weights: [400] },
  { name: "Amatic SC", category: "Handwriting", weights: [400, 700] },
  { name: "Satisfy", category: "Handwriting", weights: [400] },
  { name: "Sacramento", category: "Handwriting", weights: [400] },
  { name: "Homemade Apple", category: "Handwriting", weights: [400] },
  { name: "Permanent Marker", category: "Handwriting", weights: [400] },
  { name: "Patrick Hand", category: "Handwriting", weights: [400] },
  { name: "Creepster", category: "Scary", weights: [400] },
  { name: "Nosifer", category: "Scary", weights: [400] },
  { name: "Eater", category: "Scary", weights: [400] },
  { name: "Butcherman", category: "Scary", weights: [400] },
  { name: "Frijole", category: "Scary", weights: [400] },
  { name: "Rubik Wet Paint", category: "Scary", weights: [400] },
  { name: "Metal Mania", category: "Scary", weights: [400] },
  { name: "Sancreek", category: "Scary", weights: [400] },
  { name: "Rye", category: "Scary", weights: [400] },
  { name: "Smokum", category: "Scary", weights: [400] },
  { name: "Baloo 2", category: "Happy", weights: [400, 600, 800] },
  { name: "Chewy", category: "Happy", weights: [400] },
  { name: "Comfortaa", category: "Happy", weights: [400, 600, 700] },
  { name: "Luckiest Guy", category: "Happy", weights: [400] },
  { name: "Bubblegum Sans", category: "Happy", weights: [400] },
  { name: "Sniglet", category: "Happy", weights: [400, 800] },
  { name: "Schoolbell", category: "Happy", weights: [400] },
  { name: "Gloria Hallelujah", category: "Happy", weights: [400] },
  { name: "Delius", category: "Happy", weights: [400] },
  { name: "Pangolin", category: "Happy", weights: [400] },
];

const FALLBACK: Record<FontCategory, string> = {
  Sans: "sans-serif",
  Serif: "serif",
  Display: "sans-serif",
  Mono: "monospace",
  Handwriting: "cursive",
  Scary: "cursive",
  Happy: "cursive",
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
