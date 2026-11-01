import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { FONTS, fontsUrl, fontUrl, cssStack, snippets, type FontItem, type FontCategory } from "@/lib/fonts";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Typecase — Free fonts, no download" },
      { name: "description", content: "Browse free web fonts and copy a JavaScript, TypeScript or Python snippet to use them instantly." },
      { property: "og:title", content: "Typecase — Free fonts, no download" },
      { property: "og:description", content: "Copy one snippet, use the font by name in CSS." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CATS: ("All" | FontCategory)[] = ["All", "Sans", "Serif", "Display", "Mono", "Handwriting", "Scary", "Happy"];
type Lang = "javascript" | "typescript" | "python" | "css";
const LANGS: { id: Lang; label: string }[] = [
  { id: "javascript", label: "JavaScript" },
  { id: "typescript", label: "TypeScript" },
  { id: "python", label: "Python" },
  { id: "css", label: "CSS usage" },
];

function Index() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const [sample, setSample] = useState("The quick brown fox jumps over the lazy dog");
  const [open, setOpen] = useState<FontItem | null>(null);

  useEffect(() => {
    // Load in small batches: one huge URL is rejected by Google Fonts.
    const links: HTMLLinkElement[] = [];
    for (let i = 0; i < FONTS.length; i += 15) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = fontsUrl(FONTS.slice(i, i + 15));
      document.head.appendChild(l);
      links.push(l);
    }
    return () => links.forEach((l) => l.remove());
  }, []);

  const list = useMemo(
    () => FONTS.filter((f) => (cat === "All" || f.category === cat) && f.name.toLowerCase().includes(q.toLowerCase())),
    [q, cat],
  );

  return (
    <div className="min-h-screen">
      <header className="border-b border-foreground/80">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Free · No download · {FONTS.length} fonts</p>
          <h1 className="mt-4 font-display text-6xl leading-none md:text-8xl">Typecase</h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Pick a font, paste one snippet into your JavaScript, TypeScript or Python project, then use it by name in CSS.
          </p>
        </div>
      </header>

      <div className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-6 py-4">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search fonts…" className="field w-48" />
          <input value={sample} onChange={(e) => setSample(e.target.value)} placeholder="Type preview text" className="field min-w-0 flex-1" />
          <div className="flex flex-wrap gap-1">
            {CATS.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={c === cat ? "chip chip-on" : "chip"}>{c}</button>
            ))}
          </div>
        </div>
      </div>

      <main className="mx-auto grid max-w-6xl gap-px bg-border px-0 md:grid-cols-2">
        {list.map((f) => (
          <button key={f.name} onClick={() => setOpen(f)} className="group bg-background p-8 text-left transition-colors hover:bg-card">
            <div className="flex items-baseline justify-between font-mono text-xs text-muted-foreground">
              <span className="text-foreground">{f.name}</span>
              <span>{f.category} · {f.weights.length} wt</span>
            </div>
            <p className="mt-5 break-words text-3xl leading-tight" style={{ fontFamily: cssStack(f) }}>{sample || f.name}</p>
            <span className="mt-6 inline-block font-mono text-xs text-primary opacity-0 transition-opacity group-hover:opacity-100">Get code →</span>
          </button>
        ))}
        {list.length === 0 && <p className="bg-background p-10 text-muted-foreground md:col-span-2">No fonts match.</p>}
      </main>

      <footer className="mx-auto max-w-6xl px-6 py-10 font-mono text-xs text-muted-foreground">Fonts served free by Google Fonts.</footer>

      {open && <CodeDialog font={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

function CodeDialog({ font, onClose }: { font: FontItem; onClose: () => void }) {
  const [lang, setLang] = useState<Lang>("javascript");
  const [copied, setCopied] = useState(false);
  const code = snippets(font)[lang];
  const [dl, setDl] = useState<"idle" | "busy" | "err">("idle");

  async function download() {
    setDl("busy");
    try {
      // Ask for TTF (works on desktop) by using a plain user agent-free request.
      const css = await (await fetch(fontUrl(font))).text();
      const urls = [...css.matchAll(/url\((https:[^)]+)\)/g)].map((m) => m[1]);
      const src = urls[urls.length - 1];
      if (!src) throw new Error("no font file");
      const blob = await (await fetch(src)).blob();
      const ext = src.split(".").pop()?.split("?")[0] || "woff2";
      const a = document.createElement("a");
      const u = URL.createObjectURL(blob);
      a.href = u;
      a.download = `${font.name.replace(/ /g, "")}.${ext}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(u), 30000);
      setDl("idle");
    } catch {
      setDl("err");
    }
  }

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 p-4" onClick={onClose}>
      <div role="dialog" aria-label={`${font.name} code`} className="w-full max-w-2xl border border-foreground bg-background shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between border-b border-border p-6">
          <div>
            <h2 className="text-4xl" style={{ fontFamily: cssStack(font) }}>{font.name}</h2>
            <p className="mt-1 font-mono text-xs text-muted-foreground">font-family: {cssStack(font)};</p>
          </div>
          <button onClick={onClose} aria-label="Close" className="font-mono text-xl">×</button>
        </div>
        <div className="flex border-b border-border">
          {LANGS.map((l) => (
            <button key={l.id} onClick={() => { setLang(l.id); setCopied(false); }} className={l.id === lang ? "tab tab-on" : "tab"}>{l.label}</button>
          ))}
        </div>
        <div className="relative">
          <pre className="code-block"><code>{code}</code></pre>
          <button
            onClick={() => { navigator.clipboard.writeText(code); setCopied(true); }}
            className="absolute right-3 top-3 chip chip-on"
          >{copied ? "Copied!" : "Copy"}</button>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 p-4">
          <p className="text-sm text-muted-foreground">Step 1: paste the import snippet. Step 2: use <span className="font-mono text-foreground">'{font.name}'</span> in your CSS.</p>
          <button onClick={download} disabled={dl === "busy"} className="chip chip-on">
            {dl === "busy" ? "Downloading…" : dl === "err" ? "Try again" : "Download font"}
          </button>
        </div>
      </div>
    </div>
  );
}
