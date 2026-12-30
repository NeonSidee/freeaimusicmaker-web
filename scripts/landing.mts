// Writes the pages for one kind of song (/ai-rap-generator/, /suno-alternative/…) from index.html and
// src/landing/pages.ts, before every build: the full maker, with its own words around it.
// Runs after i18n.mts, which brings index.html up to date.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { makers } from "../src/landing/links.ts";
import { PAGES } from "../src/landing/pages.ts";
import type { Landing } from "../src/landing/types.ts";

const SITE = "https://freeaimusicmaker.com";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const attr = (s: string) => esc(s).replace(/"/g, "&quot;").replace(/\n/g, "&#10;");
/** For a <script> with data in it. */
const data = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");

const source = readFileSync("index.html", "utf8");

/** Swaps one piece of the page; the build stops where the page no longer has it. */
function swap(html: string, what: RegExp | string, by: string): string {
  const found = typeof what === "string" ? html.includes(what) : what.test(html);
  if (!found) throw new Error(`landing: not found in index.html: ${what}`);
  return html.replace(what, () => by);
}

const schema = (page: Landing, url: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#org`,
      name: "Free AI Music Maker",
      url: `${SITE}/`,
      logo: { "@type": "ImageObject", url: `${SITE}/icon-512.png`, width: 512, height: 512 },
    },
    { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: "FreeAIMusicMaker", alternateName: ["Free AI Music Maker", "freeaimusicmaker.com"], publisher: { "@id": `${SITE}/#org` } },
    {
      "@type": "WebApplication",
      "@id": `${url}#app`,
      name: page.h1,
      url,
      description: page.description,
      applicationCategory: "MultimediaApplication",
      applicationSubCategory: "AI music generator",
      operatingSystem: "Windows, macOS, Linux, ChromeOS",
      browserRequirements: "Requires Chrome or Edge on a desktop or laptop computer",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD", description: "Free, no sign up, no credits" },
      isAccessibleForFree: true,
      inLanguage: "en",
      potentialAction: {
        "@type": "CreateAction",
        name: "Open the maker with a song filled in",
        target: { "@type": "EntryPoint", urlTemplate: `${SITE}/#title={title}&sound={sound}&lyrics={lyrics}` },
      },
      image: `${SITE}/og.png`,
      publisher: { "@id": `${SITE}/#org` },
      isPartOf: { "@id": `${SITE}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Free AI Music Maker", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: page.h1, item: url },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: page.faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ],
});

const fillCard = (page: Landing) =>
  page.fill === undefined
    ? ""
    : `<form class="card fill" id="fill" autocomplete="off">
        <h2>${esc(page.fill.title)}</h2>
        <div class="fill-row">
          ${page.fill.blanks
            .map(
              (blank) =>
                `<div class="field"><label for="fill-${blank.id}">${esc(blank.label)}</label><input type="text" id="fill-${blank.id}" name="${blank.id}" maxlength="60" placeholder="${attr(blank.hint)}"${blank.must ? " required" : ""} /></div>`,
            )
            .join("\n          ")}
        </div>
        <button type="submit" class="fill-btn">${esc(page.fill.button)}</button>
        ${page.fill.note ? `<p class="small">${esc(page.fill.note)}</p>` : ""}
      </form>
      <script type="application/json" id="fill-sets">${data({ blanks: page.fill.blanks, sets: page.fill.sets })}</script>

      `;

/** Opens ChatGPT or Claude with everything asked for. The addresses work without a program too; it adds what is typed. */
const askCard = (page: Landing) => {
  if (page.ask === undefined) return "";
  const whole = page.ask.prompt + page.ask.empty;
  const button = (name: string, start: string) => `<a class="fill-btn" data-ask="${start}" href="${attr(start + encodeURIComponent(whole))}" target="_blank" rel="noopener">Write it with ${name}</a>`;
  return `<form class="card fill ask" id="ask" autocomplete="off">
        <h2><label for="topic">${esc(page.ask.title)}</label></h2>
        <textarea id="topic" name="topic" rows="1" maxlength="600" placeholder="${attr(page.ask.hint)}"></textarea>
        <div class="ask-row">
          ${button("ChatGPT", "https://chatgpt.com/?q=")}
          ${button("Claude", "https://claude.ai/new?q=")}
          <button type="button" class="link-btn" id="copy-prompt">Copy the prompt</button>
        </div>
        <p class="small">${esc(page.ask.note)}</p>
      </form>
      <script type="application/json" id="ask-prompt">${data({ prompt: page.ask.prompt, empty: page.ask.empty })}</script>

      `;
};

const address = (page: Landing) =>
  page.address === undefined
    ? ""
    : `<section class="info address" aria-labelledby="address-heading">
        <h2 id="address-heading">${esc(page.address.title)}</h2>
        <p>${esc(page.address.text)}</p>
        <pre class="address-form"><code>${esc(page.address.form)}</code></pre>
        <dl>
          ${page.address.parts.map(([name, text]) => `<div><dt><code>${esc(name)}</code></dt><dd>${esc(text)}</dd></div>`).join("\n          ")}
        </dl>
        <p>${page.address.note.replace(/&(?!\w+;|#)/g, "&amp;")}</p>
      </section>

      `;

const table = (page: Landing) =>
  page.table === undefined
    ? ""
    : `<section class="info" aria-labelledby="table-heading">
        <h2 id="table-heading">${esc(page.table.title)}</h2>
        <div class="compare"><table>
          <thead><tr>${page.table.head.map((cell) => (cell ? `<th scope="col">${esc(cell)}</th>` : "<td></td>")).join("")}</tr></thead>
          <tbody>
            ${page.table.rows.map(([name, ...cells]) => `<tr><th scope="row">${esc(name)}</th>${cells.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("\n            ")}
          </tbody>
        </table></div>
        <p class="small compare-note">${page.table.note}</p>
      </section>

      `;

const looks = (page: Landing) =>
  page.looks === undefined
    ? ""
    : `<section class="info looks" aria-labelledby="looks-heading">
        <h2 id="looks-heading">${esc(page.looks.title)}</h2>
        <div class="look-grid">
          ${page.looks.list
            .map(
              (look) =>
                `<div class="look"><h3>${esc(look.name)}</h3><p>${esc(look.text)}</p><button type="button" class="link-btn" data-sound="${attr(look.style)}" aria-label="${attr(`Use the ${look.name} sound`)}">Use this sound</button></div>`,
            )
            .join("\n          ")}
        </div>
      </section>

      `;

const words = (page: Landing) => `${table(page)}${looks(page)}<section class="info how" aria-labelledby="how-heading">
        <h2 id="how-heading">${esc(page.how.title)}</h2>
        <ol class="steps">
          ${page.how.steps.map((step) => `<li><h3>${esc(step.title)}</h3><p>${esc(step.text)}</p></li>`).join("\n          ")}
        </ol>
      </section>

      <section class="info uses" aria-labelledby="uses-heading">
        <h2 id="uses-heading">${esc(page.tips.title)}</h2>
        <div class="use-grid">
          ${page.tips.list.map((tip) => `<div><h3>${esc(tip.title)}</h3><p>${esc(tip.text)}</p></div>`).join("\n          ")}
        </div>
      </section>

      ${address(page)}<section class="info faq" aria-labelledby="faq-heading">
        <h2 id="faq-heading">Questions</h2>
        ${page.faq.map(({ q, a }) => `<details><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join("\n        ")}
      </section>

      ${makers(page.slug)}
    </main>`;

function build(page: Landing): string {
  const url = `${SITE}/${page.slug}/`;
  let out = source;
  // Head
  out = swap(out, /<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`);
  out = swap(out, /<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${attr(page.description)}" />`);
  out = swap(out, `<link rel="canonical" href="${SITE}/" />`, `<link rel="canonical" href="${url}" />`);
  out = swap(out, /<!--langdetect-->[\s\S]*?<!--\/langdetect-->\s*/, "");
  out = swap(out, /<!--alternates-->[\s\S]*?<!--\/alternates-->\s*/, "");
  out = swap(out, `<meta property="og:url" content="${SITE}/" />`, `<meta property="og:url" content="${url}" />`);
  for (const kind of ['property="og', 'name="twitter']) {
    out = swap(out, new RegExp(`<meta ${kind}:title" content="[^"]*" />`), `<meta ${kind}:title" content="${attr(page.title)}" />`);
    out = swap(out, new RegExp(`<meta ${kind}:description" content="[^"]*" />`), `<meta ${kind}:description" content="${attr(page.description)}" />`);
  }
  out = swap(out, /(?:<script type="application\/ld\+json">[\s\S]*?<\/script>\s*)+/, `<script type="application/ld+json">${data(schema(page, url))}</script>\n  `);
  // Top of the page
  out = swap(out, /<h1>[^<]*<\/h1>/, `<h1>${esc(page.h1)}</h1>`);
  out = swap(out, /<p class="lede">[\s\S]*?<\/p>/, `<p class="lede">${esc(page.lede)}</p>`);
  out = swap(out, /(<ul class="promises"[^>]*>)[\s\S]*?<\/ul>/, `<ul class="promises" aria-label="What free means here">${page.promises.map((text) => `<li>${esc(text)}</li>`).join("")}</ul>`);
  // The maker, with this page's sound in it
  out = swap(out, '<form class="card" id="studio" novalidate>', `${askCard(page)}${fillCard(page)}<form class="card" id="studio" novalidate>`);
  if (page.style) out = swap(out, /(<textarea\s+id="style"[^>]*>)<\/textarea>/, out.match(/<textarea\s+id="style"[^>]*>/)![0] + esc(page.style) + "</textarea>");
  // The words below it
  out = swap(out, /<section class="info how"[\s\S]*?<\/main>/, words(page));
  // What "Try an example" puts in, and the small program for the boxes and sounds
  const examples = [
    ...(page.wordless ? page.looks!.list.filter((look) => !/vocals/.test(look.style) || /no vocals/.test(look.style)).map((look) => ({ style: look.style, lyrics: "" })) : []),
    ...(page.examples ?? []),
    ...(page.fill?.sets.map((set) => ({ style: set.style, lyrics: written(page, set.lyrics) })) ?? []),
  ];
  out = swap(
    out,
    '<script type="module" src="/src/main.ts"></script>',
    `${examples.length ? `<script type="application/json" id="page-examples">${data(examples)}</script>\n    ` : ""}<script type="module" src="/src/main.ts"></script>\n    <script type="module" src="/src/landing/landing.ts"></script>`,
  );
  return out;
}

/** The lyrics of a page's form as they read with the hints filled in: its examples. */
function written(page: Landing, lyrics: string): string {
  let out = lyrics.replace(/\{\w+\?\}/g, "");
  for (const blank of page.fill!.blanks) out = out.replaceAll(`{${blank.id}}`, blank.hint);
  return out.replace(/^[a-z]/gm, (letter) => letter.toUpperCase());
}

for (const page of PAGES) {
  mkdirSync(page.slug, { recursive: true });
  writeFileSync(`${page.slug}/index.html`, build(page));
}

// The skill for AI assistants, and the list in which they look for one (agentskills.io). The list holds the
// skill's fingerprint, so it is written anew with every build.
const SKILL = "free-ai-music-maker";
const skill = readFileSync(`public/.well-known/agent-skills/${SKILL}/SKILL.md`);
writeFileSync(
  "public/.well-known/agent-skills/index.json",
  `${JSON.stringify(
    {
      $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
      skills: [
        {
          name: SKILL,
          type: "skill-md",
          description: /^description: (.+)$/m.exec(skill.toString("utf8"))![1],
          url: `/.well-known/agent-skills/${SKILL}/SKILL.md`,
          digest: `sha256:${createHash("sha256").update(skill).digest("hex")}`,
        },
      ],
    },
    null,
    2,
  )}\n`,
);
console.log(`landing: wrote ${PAGES.length} pages`);
