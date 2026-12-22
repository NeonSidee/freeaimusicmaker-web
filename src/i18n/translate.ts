// Puts the page into the language of its address (/es/, /pt/, /fr/, /de/).
// The pages are translated when they are built (see scripts/i18n.mjs); this
// does the same for text the script adds while someone uses the page.
// Only the language that is needed is fetched, in its own small file.
const FILES = import.meta.glob<{ strings: string[]; patterns: string[] }>("./langs/*.ts");

// The folder in the address decides the language (/es/, /zh/…)
const load = FILES[`./langs/${location.pathname.split("/")[1]}.ts`];

// What people wrote themselves (song titles, lyrics, sound descriptions) stays as it is
const OWN_TEXT = ".title-text, .meta, .words-sheet, .ticker, textarea, input, [data-own]";
const ATTRS = ["placeholder", "title", "aria-label", "alt"] as const;

const exact = new Map<string, string>();
const withNumbers: [RegExp, string][] = [];

export function tr(text: string): string {
  if (!exact.size) return text;
  // Notes made of several lines are translated line by line
  if (text.includes("\n") && text.trim().includes("\n")) return text.split("\n").map(tr).join("\n");
  const trimmed = text.trim();
  if (!trimmed) return text;
  let out = exact.get(trimmed);
  if (out === undefined) {
    for (const [english, translation] of withNumbers) {
      const match = english.exec(trimmed);
      if (!match) continue;
      out = translation
        .replace(/\{(\d)\}/g, (_: string, n: string) => tr(match[Number(n)] ?? ""))
        .replace(/\$(\d)/g, (_: string, n: string) => match[Number(n)] ?? "");
      break;
    }
  }
  if (out === undefined) return text;
  const lead = text.slice(0, text.indexOf(trimmed));
  const tail = text.slice(text.indexOf(trimmed) + trimmed.length);
  return lead + out + tail;
}

function own(node: Node): boolean {
  const el = node instanceof Element ? node : node.parentElement;
  return !!el?.closest(OWN_TEXT);
}

function translateNode(root: Node) {
  if (root.nodeType === Node.TEXT_NODE) {
    if (own(root)) return;
    const next = tr(root.nodeValue ?? "");
    if (next !== root.nodeValue) root.nodeValue = next;
    return;
  }
  if (!(root instanceof Element) || root.closest("script, style")) return;
  translateAttrs(root);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (node instanceof Element) translateAttrs(node);
    else if (!own(node)) {
      const next = tr(node.nodeValue ?? "");
      if (next !== node.nodeValue) node.nodeValue = next;
    }
  }
}

function translateAttrs(el: Element) {
  for (const name of ATTRS) {
    const value = el.getAttribute(name);
    if (!value) continue;
    // A text box's hint is ours; what is typed in it is not
    const next = tr(value);
    if (next !== value) el.setAttribute(name, next);
  }
}

export async function startTranslating() {
  if (!load) return;
  const [{ EN, EN_PATTERNS }, file] = await Promise.all([import("./en"), load()]);
  EN.forEach((english, i) => {
    if (file.strings[i] !== english) exact.set(english, file.strings[i]!);
  });
  EN_PATTERNS.forEach((english, i) => withNumbers.push([english, file.patterns[i]!]));
  translateNode(document.body);
  new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === "characterData") translateNode(record.target);
      else if (record.type === "attributes") translateAttrs(record.target as Element);
      else record.addedNodes.forEach(translateNode);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: [...ATTRS] });
}
