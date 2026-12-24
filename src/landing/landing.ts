// The pages for one kind of song (/ai-rap-generator/, /suno-alternative/…). The maker on them is the same as on
// the main page; this adds the sounds to tap and the boxes that write a first set of lyrics.
import { track } from "../track";
import type { Blank, Example } from "./types";

const studio = document.getElementById("studio")!;
const lyricsEl = document.getElementById("lyrics") as HTMLTextAreaElement;
const styleEl = document.getElementById("style") as HTMLTextAreaElement;
const sounds = [...document.querySelectorAll<HTMLButtonElement>("[data-sound]")];
const fill = document.getElementById("fill") as HTMLFormElement | null;
const { blanks, sets } = JSON.parse(document.getElementById("fill-sets")?.textContent ?? '{"blanks":[],"sets":[]}') as { blanks: Blank[]; sets: Example[] };

/** As if typed: the maker follows its boxes by their "input". */
function put(el: HTMLTextAreaElement, text: string) {
  el.value = text;
  el.dispatchEvent(new Event("input", { bubbles: true }));
}
const show = () => studio.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });

// A sound this page put there may be swapped for another; one the person wrote stays theirs
const ours = new Set([...sounds.map((button) => button.dataset.sound!), ...sets.map((set) => set.style)]);
let picked = false; // a sound tapped below holds, whatever lyrics are written after it

function mark() {
  for (const button of sounds) button.closest(".look")!.classList.toggle("is-on", button.dataset.sound === styleEl.value.trim());
}
for (const button of sounds) {
  button.addEventListener("click", () => {
    put(styleEl, button.dataset.sound!);
    picked = true;
    track("example", { page: location.pathname });
    show();
  });
}
styleEl.addEventListener("input", mark);
window.addEventListener("pageshow", mark);
mark();

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

let next = 0;
fill?.addEventListener("submit", (event) => {
  event.preventDefault();
  const answers = new FormData(fill);
  const set = sets[next++ % sets.length]!;
  const said = new Map(blanks.map((blank) => [blank.id, String(answers.get(blank.id) ?? "").replace(/\s+/g, " ").replace(/[\s.,;!]+$/, "").trim()]));
  let lines = set.lyrics.split("\n");
  for (const blank of blanks) {
    const text = said.get(blank.id)!;
    if (blank.optional) {
      // Lines about something left out go: from the one that names it to the one marked "{age?}"
      const end = lines.findIndex((line) => line.includes(`{${blank.id}?}`));
      const start = lines.findIndex((line) => line.includes(`{${blank.id}}`));
      if (text === "" && start >= 0 && end >= 0) lines.splice(start, end - start + 1);
      lines = lines.map((line) => line.replace(`{${blank.id}?}`, ""));
    }
    lines = lines.map((line) => line.replaceAll(`{${blank.id}}`, blank.must ? capital(text) : text || blank.hint));
  }
  put(lyricsEl, lines.map(capital).join("\n"));
  const now = styleEl.value.trim();
  if (now === "" || (ours.has(now) && !picked)) put(styleEl, set.style);
  track("example", { page: location.pathname, fill: true });
  fill.querySelector("button")!.textContent = "Write other words";
  show();
});

// What the song is about goes into the addresses of the buttons, so one tap opens ChatGPT or Claude with it
const ask = document.getElementById("ask") as HTMLFormElement | null;
if (ask) {
  const topic = document.getElementById("topic") as HTMLTextAreaElement;
  const { prompt, empty } = JSON.parse(document.getElementById("ask-prompt")!.textContent!) as { prompt: string; empty: string };
  const whole = () => prompt + (topic.value.trim() || empty);
  const links = [...ask.querySelectorAll<HTMLAnchorElement>("a[data-ask]")];
  const follow = () => {
    topic.style.height = "auto";
    topic.style.height = `${topic.scrollHeight + (topic.offsetHeight - topic.clientHeight)}px`;
    for (const link of links) link.href = link.dataset.ask! + encodeURIComponent(whole());
  };
  topic.addEventListener("input", follow);
  topic.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" || event.shiftKey || event.isComposing) return;
    event.preventDefault();
    links[0]!.click();
  });
  window.addEventListener("pageshow", follow);
  window.addEventListener("resize", follow);
  follow();
  // Counted is which button, never what stands in the box
  for (const link of links) link.addEventListener("click", () => track("example", { page: location.pathname, ask: link.dataset.ask!.includes("claude") ? "Claude" : "ChatGPT" }));
  const copy = document.getElementById("copy-prompt") as HTMLButtonElement;
  copy.addEventListener("click", () => {
    void navigator.clipboard?.writeText(whole()).then(() => {
      track("example", { page: location.pathname, ask: "copy" });
      copy.textContent = "Copied";
      window.setTimeout(() => (copy.textContent = "Copy the prompt"), 2500);
    });
  });
}
