// The links to the pages for one kind of song: at the foot of the main page and of each of them.
import { PAGES } from "./pages.ts";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export const makers = (current?: string): string =>
  `<nav class="info makers" aria-labelledby="makers-heading">
        <h2 id="makers-heading">${current === undefined ? "Song makers" : "More song makers"}</h2>
        <ul>
          ${[...(current === undefined ? [] : [{ slug: "", link: "AI music maker" }]), ...PAGES.filter((page) => page.slug !== current), { slug: "free-ai-music-generators", link: "Free generators compared" }]
            .map((page) => `<li><a href="/${page.slug ? `${page.slug}/` : ""}">${esc(page.link)}</a></li>`)
            .join("\n          ")}
        </ul>
      </nav>`;
