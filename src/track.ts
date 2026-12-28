// Anonymous usage events for the site owner's stats page. No cookies, no
// identifiers stored in the browser; the server only keeps a hashed visitor.
type Props = Record<string, string | number | boolean | undefined>;

const ENDPOINT = "/api/e";
const enabled = location.hostname === "freeaimusicmaker.com" || location.hostname === "www.freeaimusicmaker.com";

// The site owner's own devices are marked once (by opening the site with ?me,
// or by signing in to the stats page) and never counted in the stats.
const OWN_KEY = "songgen:own";
try {
  const url = new URL(location.href);
  if (url.searchParams.has("me")) {
    localStorage.setItem(OWN_KEY, "1");
    url.searchParams.delete("me");
    history.replaceState(null, "", url);
  }
} catch {
  /* storage blocked */
}
export function markOwnDevice() {
  try {
    localStorage.setItem(OWN_KEY, "1");
  } catch {
    /* storage blocked */
  }
}
const isOwn = () => {
  try {
    return localStorage.getItem(OWN_KEY) === "1";
  } catch {
    return false;
  }
};

// What networks hang onto every link of theirs. Which one it is says where the visitor was; the number itself is never kept.
const HUNG_ON: [name: string, place: string][] = [
  ["fbclid", "facebook-or-instagram"], ["igsh", "instagram.com"], ["igshid", "instagram.com"], ["ttclid", "tiktok.com"], ["twclid", "x.com"],
  ["rdt_cid", "reddit.com"], ["ScCid", "snapchat.com"], ["epik", "pinterest.com"], ["li_fat_id", "linkedin.com"], ["gclid", "google.com"], ["msclkid", "bing.com"],
];

/** Where a visit came from. `sure`: the browser named the page, or a network left its mark. Otherwise only the link's label speaks, if it has one. */
interface Origin {
  from: string;
  sure: boolean;
  page?: string; // the path on that site, where it is told (most sites only give their name)
  label?: string; // what the link was labelled with: ChatGPT and others put their name there, and we do in links of our own
  part?: string; // and more closely: which post or list
}
let origin: Origin | undefined;
function cameFrom(): Origin {
  if (origin) return origin;
  let from = document.referrer;
  if (from.startsWith(`${location.origin}/`)) {
    // From one of our own pages: the front page sends people on to their language and notes where they came from
    from = "";
    try {
      from = sessionStorage.getItem("songgen:from") ?? "";
      sessionStorage.removeItem("songgen:from");
    } catch {
      /* storage blocked */
    }
  }
  const asked = new URLSearchParams(location.search);
  const word = (name: string) => (/^[\w .+-]{2,60}$/.test(asked.get(name) ?? "") ? asked.get(name)! : undefined);
  const label = word("utm_source") ?? word("ref");
  const network = HUNG_ON.find(([name]) => asked.has(name))?.[1];
  origin = { from, sure: Boolean(from || network), label, part: word("utm_campaign") };
  if (from) {
    try {
      const path = new URL(from).pathname;
      if (path.length > 1) origin.page = path.slice(0, 120);
    } catch {
      /* not an address */
    }
    return origin;
  }
  if (network) origin.from = `https://${network}/`;
  else if (label) origin.from = `https://${label.replace(/[^\w.-]+/g, "-").replace(/^-|-$/g, "")}/`;
  return origin;
}

export function track(type: string, props: Props = {}) {
  if (!enabled) return;
  const clean: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(props)) if (value !== undefined) clean[key] = value;
  if (isOwn()) clean.own = true;
  // Brave says it is Chrome in everything it sends: every event has to say so, or the stats call it Chrome
  if ((navigator as Navigator & { brave?: unknown }).brave) clean.brave = true;
  if (type === "view") {
    const { sure, page, label, part, from } = cameFrom();
    if (page) clean.page = page;
    if (label) clean.label = label;
    if (part) clean.part = part;
    if (from && !sure) clean.unseen = true;
  }
  const body = JSON.stringify({ t: type, p: clean, r: type === "view" ? cameFrom().from : undefined });
  try {
    // sendBeacon survives the page closing; fetch keepalive is the fallback
    if (!navigator.sendBeacon?.(ENDPOINT, new Blob([body], { type: "text/plain" }))) {
      void fetch(ENDPOINT, { method: "POST", body, keepalive: true }).catch(() => undefined);
    }
  } catch {
    /* stats are never worth breaking the page for */
  }
}
